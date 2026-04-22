import listService from "../service/list-service.js";

class ListController {
  async addList(req, res, next) {
    try {
      const userId = req.user.id;
      const { name } = req.body;
      const addedList = await listService.addList(userId, name);
      return res.json(addedList);
    } catch (error) {
      next(error);
    }
  }

  async editList(req, res, next) {
    try {
      const listId = req.params.id;
      const { name } = req.body;
      const editedList = await listService.editList(listId, name);
      return res.json(editedList);
    } catch (error) {
      next(error);
    }
  }

  async deleteList(req, res, next) {
    try {
      const listId = req.params.id;
      const deletedList = await listService.deleteList(listId);
      return res.json(deletedList);
    } catch (error) {
      next(error);
    }
  }

  async addMangaToList(req, res, next) {
    try {
      const listId = req.params.listId;
      const userId = req.user.id;
      const { mangaId } = req.body;
      const addedManga = await listService.addMangaToList(userId, listId, mangaId);
      return res.json(addedManga);
    } catch (error) {
      next(error);
    }
  }

  async deleteMangaFromList(req, res, next) {
    try {
      const { listId, mangaId } = req.params;
      const deletedManga = await listService.deleteMangaFromList(
        listId,
        mangaId,
      );
      return res.json(deletedManga);
    } catch (error) {
      next(error);
    }
  }

  async getUserList(req, res, next) {
    try {
      const userId = req.user.id;
      const userLists = await listService.getUserLists(userId);
      return res.json(userLists);
    } catch (error) {
      next(error);
    }
  }

  async getListContent(req, res, next) {
    try {
      const listId = req.params.id;
      const listContent = await listService.getListContent(listId);
      return res.json(listContent);
    } catch (error) {
      next(error);
    }
  }
}

export default new ListController();
