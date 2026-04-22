import MangaDto from "../dtos/manga-dto.js";
import ChangeRequest from "../models/change-request.js";
import mangaService from "./manga-service.js";
import translatorService from "./translator-service.js";
import fileEntiryService from "./file-entiry-service.js";

class ChangeRequestService {
  handlerMap = new Map([
    [
      "manga:create",
      async (req) => {
        const mangaDto = MangaDto.forCreate(req.Changes);
        const newManga = await mangaService.addManga(mangaDto);
        if (req.Changes.Cover_URL) {
          const newCoverUrl = await fileEntiryService.moveMangaCover(
            req.Changes.Cover_URL,
            `manga/${newManga.Id}/cover`
          );
          await newManga.$query().patch({ Cover_URL: newCoverUrl });
          newManga.Cover_URL = newCoverUrl;
        }
        return newManga;
      },
    ],
    [
      "manga:update",
      async (req) => {
        const mangaDto = MangaDto.forUpdate(req.Changes);
        const updatedManga = await mangaService.editManga(req.Entity_Id, mangaDto);
        if (req.Changes.Cover_URL) {
          const newCoverUrl = await fileEntiryService.moveMangaCover(
            req.Changes.Cover_URL,
            `manga/${updatedManga.Id}/cover`
          );
          await updatedManga.$query().patch({ Cover_URL: newCoverUrl });
          updatedManga.Cover_URL = newCoverUrl;
        }
        return updatedManga;
      },
    ],
    [
      "translator_team:add_relation",
      async (req) => {
        const { teamId, mangaId } = req.Changes;
        return await translatorService.addTeamToManga(teamId, mangaId);
      },
    ],
  ]);

  async requestAddTranslatorTeamToManga(userId, data, comment = null) {
    const addedRequest = await ChangeRequest.query().insert({
      userId,
      Entity_Type: "translator_team",
      Action: "add_relation",
      Status: "pending",
      Entity_Id: null,
      Changes: data,
      Comment: comment,
    });
    return addedRequest;
  }

  async requestCreateManga(
    userId,
    mangaData,
    comment = null,
    coverFile = null
  ) {
    const addedRequest = await ChangeRequest.query().insert({
      userId,
      Entity_Type: "manga",
      Action: "create",
      Status: "pending",
      Entity_Id: null,
      Changes: mangaData,
      Comment: comment,
    });
    if (coverFile) {
      const coverURL = await fileEntiryService.uploadMangaCover(
        coverFile,
        `request-${addedRequest.Id}`
      );

      await addedRequest.$query().patch({
        Changes: {
          ...addedRequest.Changes,
          Cover_URL: coverURL,
        },
      });

      addedRequest.Changes.Cover_URL = coverURL;
    }
    return addedRequest;
  }

  async requestEditManga(
    userId,
    mangaId,
    mangaData,
    comment = null,
    coverFile = null
  ) {
    const addedRequest = await ChangeRequest.query().insert({
      userId,
      Entity_Type: "manga",
      Action: "update",
      Status: "pending",
      Entity_Id: mangaId,
      Changes: mangaData,
      Comment: comment,
    });
    if (coverFile) {
      const coverURL = await fileEntiryService.uploadMangaCover(
        coverFile,
        `request-${addedRequest.Id}`
      );

      await addedRequest.$query().patch({
        Changes: {
          ...addedRequest.Changes,
          Cover_URL: coverURL,
        },
      });
      addedRequest.Changes.Cover_URL = coverURL;
    }
    return addedRequest;
  }

  async approveRequest(requestId, moderatorId, moderatorComment = null) {
    const request = await ChangeRequest.query().findById(requestId);

    if (!request || request.Status !== "pending") {
      throw new Error("Invalid request");
    }

    const handlerKey = `${request.Entity_Type}:${request.Action}`;
    const handler = this.handlerMap.get(handlerKey);

    if (!handler) {
      throw new Error(`No handler for ${handlerKey}`);
    }

    const result = await handler(request);

    await request.$query().patch({
      Status: "approved",
      Moderator_Id: moderatorId,
      Moderator_Comment: moderatorComment,
      Moderated_At: new Date(),
    });

    return { request, result };
  }

  async rejectRequest(requestId, moderatorId, moderatorComment = null) {
    const request = await ChangeRequest.query().findById(requestId);

    if (!request || request.Status !== "pending") {
      throw new Error("Invalid request");
    }

    await request.$query().patch({
      Status: "rejected",
      Moderator_Id: moderatorId,
      Moderator_Comment: moderatorComment,
      Moderated_At: new Date(),
    });

    return request;
  }

  async getRequests(filters = {}) {
    let requests = ChangeRequest.query()
      .withGraphFetched("[user, admin]")
      .modifyGraph("user", (builder) => {
        builder.select("id", "name", "avatar");
      })
      .modifyGraph("admin", (builder) => {
        builder.select("id", "name", "avatar");
      })
      .orderBy("Created_At", "desc");
    if (filters.entityType) {
      requests = requests.where("Entity_Type", filters.entityType);
    }
    if (filters.status) {
      requests = requests.where("Status", filters.status);
    }

    return await requests;
  }
}

export default new ChangeRequestService();
