import Lists from "../models/lists.js";
import ListManga from "../models/listManga.js";
import Manga from "../models/manga.js";

class ListService {
  async addList(userId, name) {
    const addedList = await Lists.query().insert({
      userId,
      Name: name,
    });

    return addedList;
  }

  async editList(listId, name) {
    const isExist = await this.isExistList(listId);

    if (!isExist) {
      throw new Error("List wasn't found.");
    }

    const editedList = await Lists.query().patchAndFetchById(listId, {
      Name: name,
    });

    return editedList;
  }

  async isExistList(id) {
    return !!(await Lists.query().findById(id));
  }

  async deleteList(listId) {
    const deletedList = await Lists.query().deleteById(listId);
    return deletedList;
  }

  async addMangaToList(userId, listId, mangaId) {
    const existing = await ListManga.query()
      .join("Lists", "Lists.Id", "ListManga.List_Id")
      .where("Lists.userId", userId)
      .andWhere("ListManga.Manga_Id", mangaId)
      .first();

    if (existing) {
      if (existing.List_Id === listId) return existing;
      await ListManga.query()
        .where({ List_Id: existing.List_Id, Manga_Id: mangaId })
        .delete();
    }

    const addedManga = await ListManga.query().insert({
      Manga_Id: mangaId,
      List_Id: listId,
    });

    const list = await Lists.query().findById(listId);

    return { listId: listId, listName: list.Name };
  }

  async deleteMangaFromList(listId, mangaId) {
    const deletedManga = await ListManga.query()
      .delete()
      .where({ List_Id: listId, Manga_Id: mangaId });
    return deletedManga;
  }

  async getUserLists(userId) {
    const userLists = await Lists.query().where({ userId });
    return userLists.map((list) => ({ Id: list.Id, Name: list.Name }));
  }

  async getListContent(listId) {
    const listContent = await ListManga.query()
      .where({ List_Id: listId })
      .withGraphFetched("manga");
    return listContent.map((list) => ({
      MangaId: list.Manga_Id,
      MangaName: list.manga.Name,
      Cover: list.manga.Cover_URL,
    }));
  }
}

export default new ListService();
