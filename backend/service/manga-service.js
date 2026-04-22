import Manga from "../models/manga.js";
import ReleaseStatus from "../models/releaseStatus.js";
import TranslationStatus from "../models/translationStatus.js";
import TypeOfTitle from "../models/typeOfTitle.js";
import Genre from "../models/genre.js";
import Tag from "../models/tag.js";
import Author from "../models/author.js";
import knex from "knex";

class MangaService {
  async addManga(mangaDto) {
    const newManga = await Manga.query().insertGraph(
      {
        Name: mangaDto.name,
        Description: mangaDto.description,
        Author_Id: mangaDto.authorId,
        TypeOfTitle_Id: mangaDto.typeOfTitleId,
        TranslationStatus_Id: mangaDto.translationStatusId,
        ReleaseStatus_Id: mangaDto.releaseStatusId,
        genres: mangaDto.genreIds.map((id) => ({ Id: id })),
        tags: mangaDto.tagIds.map((id) => ({ Id: id })),
        Cover_URL: mangaDto.coverURL,
      },
      { relate: true },
    );

    return newManga;
  }

  async getMangas(userId) {
    const query = Manga.query().withGraphFetched(
      "[author, typeOfTitle, translationStatus, releaseStatus, genres, tags, translatorTeams]",
    );
    console.log(userId);

    if (userId) {
      query
        .leftJoin("ListManga", "Manga.Id", "ListManga.Manga_Id")
        .leftJoin("Lists", function () {
          this.on("ListManga.List_Id", "Lists.Id").andOn(
            "Lists.userId",
            "=",
            Manga.knex().raw("?", [userId]),
          );
        })
        .select("Manga.*", "Lists.Id as listId", "Lists.Name as listName");
    }

    return query;
  }

  async editManga(id, mangaDto) {
    const updateData = {
      Id: id,
    };

    if (mangaDto.name !== undefined) updateData.Name = mangaDto.name;
    if (mangaDto.description !== undefined)
      updateData.Description = mangaDto.description;
    if (mangaDto.authorId !== undefined)
      updateData.Author_Id = mangaDto.authorId;
    if (mangaDto.typeOfTitleId !== undefined)
      updateData.TypeOfTitle_Id = mangaDto.typeOfTitleId;
    if (mangaDto.translationStatusId !== undefined)
      updateData.TranslationStatus_Id = mangaDto.translationStatusId;

    if (mangaDto.genreIds !== undefined) {
      updateData.genres = mangaDto.genreIds.map((id) => ({
        Id: id,
      }));
    }

    if (mangaDto.tagIds !== undefined) {
      updateData.tags = mangaDto.tagIds.map((id) => ({
        Id: id,
      }));
    }

    const updatedManga = await Manga.query().upsertGraph(updateData, {
      relate: true,
      unrelate: true,
      noInsert: true,
    });

    return await Manga.query()
      .findById(id)
      .withGraphFetched(
        "[author, typeOfTitle, translationStatus, releaseStatus, genres, tags]",
      );
  }

  async getMangaFilters() {
    const [
      releaseStatusesDb,
      typeOfTitlesDb,
      translationStatusesDb,
      genresDb,
      tagsDb,
    ] = await Promise.all([
      ReleaseStatus.query(),
      TypeOfTitle.query(),
      TranslationStatus.query(),
      Genre.query(),
      Tag.query(),
    ]);

    const releaseStatuses = releaseStatusesDb.map((r) => r.Status);
    const typeOfTitles = typeOfTitlesDb.map((t) => t.Type);
    const translationStatuses = translationStatusesDb.map((t) => t.Status);
    const genres = genresDb.map((g) => g.Name);
    const tags = tagsDb.map((t) => t.Name);

    return {
      releaseStatuses,
      typeOfTitles,
      translationStatuses,
      genres,
      tags,
    };
  }

  async getMangaDetails(id, userId) {
    const query = Manga.query()
      .findById(id)
      .withGraphFetched(
        "[author, typeOfTitle, translationStatus, releaseStatus, genres, tags, translatorTeams]",
      );

    if (userId) {
      query
        .leftJoin("ListManga", "Manga.Id", "ListManga.Manga_Id")
        .leftJoin("Lists", "ListManga.List_Id", "Lists.Id")
        .where("Lists.userId", userId)
        .select("Manga.*", "Lists.Id as listId", "Lists.Name as listName");
    }

    return query;
  }

  async getMangaСharacteristics() {
    const [
      releaseStatusesDb,
      typeOfTitlesDb,
      translationStatusesDb,
      genresDb,
      tagsDb,
      authorDb,
    ] = await Promise.all([
      ReleaseStatus.query(),
      TypeOfTitle.query(),
      TranslationStatus.query(),
      Genre.query(),
      Tag.query(),
      Author.query(),
    ]);

    const releaseStatuses = releaseStatusesDb.map((r) => ({
      Id: r.Id,
      Name: r.Status,
    }));
    const typeOfTitles = typeOfTitlesDb.map((t) => ({
      Id: t.Id,
      Name: t.Type,
    }));
    const translationStatuses = translationStatusesDb.map((t) => ({
      Id: t.Id,
      Name: t.Status,
    }));
    const genres = genresDb.map((g) => ({ Id: g.Id, Name: g.Name }));
    const tags = tagsDb.map((t) => ({ Id: t.Id, Name: t.Name }));
    const authors = authorDb.map((a) => ({ Id: a.Id, Name: a.Pseudonym }));

    return {
      releaseStatuses,
      typeOfTitles,
      translationStatuses,
      genres,
      tags,
      authors,
    };
  }
}

export default new MangaService();
