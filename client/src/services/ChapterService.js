import $api from "../http";

export default class ChapterService {
  static async addChapter(formData) {
    return $api.post("/chapter", formData);
  }

  static async getChapterPages(id) {
    return $api.get(`/chapter/${id}`);
  }
}
