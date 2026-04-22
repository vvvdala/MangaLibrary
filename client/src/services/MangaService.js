import $api from "../http";

export default class MangaService {
  static async getMangas() {
    return $api.get("/get-mangas");
  }

  static async getFilters() {
    return $api.get("/get-filters");
  }

  static async getMangaDetails(id) {
    return $api.get(`/manga/${id}`);
  }

  static async getMangaChapters(id) {
    return $api.get(`/manga/${id}/chapters`);
  }

  static async getListsNames() {
    return $api.get("/lists");
  }

  static async getListContent(id) {
    return $api.get(`/lists/${id}/manga`);
  }

  static async editList(id, name) {
    const body = { name };
    return $api.patch(`/lists/${id}`, body);
  }

  static async deleteList(id) {
    return $api.delete(`/lists/${id}`);
  }

  static async addList(name) {
    const body = { name };
    return $api.post("/lists", body);
  }

  static async addMangaToList(listId, mangaId) {
    const body = { mangaId };
    return $api.post(`/lists/${listId}/manga`, body);
  }

  static async getMangaCharacteristics() {
    return $api.get("/manga-characteristics");
  }

  static async requestAddManga(formData) {
    return $api.post("/manga", formData);
  }

  static async requestEditManga(id, formData) {
    return $api.post(`/manga/${id}`, formData);
  }
}
