import $api from "../http";

export default class CommentService {
  static async getComments(mangaId = null, mangaPageId = null) {
    return $api.get("/comments", {
      params: {
        mangaId,
        mangaPage: mangaPageId,
      },
    });
  }

  static async addComment(comment) {
    return $api.post("/comments", comment);
  }

  static async rateComment(id, value) {
    return $api.post(`/comments/${id}/rate`, value);
  }
}
