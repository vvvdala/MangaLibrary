import Chapter from "../models/chapter.js";
import MangaPages from "../models/mangaPages.js";
import fileEntiryService from "./file-entiry-service.js";
import TranslatorTeam from "../models/translatorTeam.js";
import { can } from "../permissions/persmission-service.js";

class ChapterService {
  async addChapter(mangaId, teamId, volume, number, pages, userId) {
    const user = await TranslatorTeam.relatedQuery("users")
      .for(teamId)
      .where("users.id", userId)
      .first();

    if (!user) {
      throw new Error("User is not member of this team.");
    }

    console.log(user);

    const role = user.Role;

    if (!can(role, "team:add-chapter")) {
      throw new Error("No permission to add chapter.");
    }

    const chapter = await Chapter.query().insert({
      Manga_Id: mangaId,
      Team_Id: teamId,
      Volume: volume,
      Number: number,
    });

    const uploadedPagesURL = await fileEntiryService.uploadMangaPages(
      pages,
      mangaId,
      teamId,
      volume,
      number,
    );

    const pageData = uploadedPagesURL.map((url, index) => ({
      Chapter_Id: chapter.Id,
      Page: index + 1,
      Image_URL: url,
    }));

    await MangaPages.query().insert(pageData);

    return chapter;
  }

  async deleteChapter(chapterId) {
    const pages = await MangaPages.query().where("Chapter_Id", chapterId);
    const pagesURLs = pages.map((page) => page.Image_URL);
    await fileEntiryService.deleteMangaPages(pagesURLs);
    await Chapter.query().deleteById(chapterId);
    return { success: true };
  }

  async getMangaChapters(id) {
    const chapters = await Chapter.query()
      .where("Manga_Id", id)
      .joinRelated("team")
      .select(
        "Chapter.Id",
        "Chapter.Volume",
        "Chapter.Number",
        "Chapter.Name",
        "Chapter.Published_At",
        "team.Id as TeamId",
        "team.Name as TeamName",
      );

    const result = chapters.map((ch) => ({
      Id: ch.Id,
      Volume: ch.Volume,
      Number: Number(ch.Number),
      Name: ch.Name,
      Published_At: ch.Published_At,
      Translator: {
        Id: ch.TeamId,
        Name: ch.TeamName,
      },
    }));

    result.sort((a, b) => {
      if (a.Volume !== b.Volume) {
        return a.Volume - b.Volume;
      }
      return a.Number - b.Number;
    });

    return result;
  }

  async getChapterPages(id) {
    return MangaPages.query().where("Chapter_Id", id);
  }
}

export default new ChapterService();
