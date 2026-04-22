import CommentDto from "../dtos/comment-dto.js";
import commentService from "../service/comment-service.js";

class CommentController {
  async addComment(req, res, next) {
    try {
      const userId = req.user.id;
      const commentDto = new CommentDto(req.body);
      const addedComment = await commentService.addComment(commentDto, userId);
      return res.json(addedComment);
    } catch (error) {
      next(error);
    }
  }

  async editComment(req, res, next) {
    try {
      const commentId = req.params.id;
      const { content } = req.body;
      const editedComment = await commentService.editComment(
        commentId,
        content
      );
      return res.json(editedComment);
    } catch (error) {
      next(error);
    }
  }

  async deleteComment(req, res, next) {
    try {
      const commentId = req.params.id;
      const deletedComment = await commentService.deleteComment(commentId);
      return res.json(deletedComment);
    } catch (error) {
      next(error);
    }
  }

  async rateComment(req, res, next) {
    try {
      const userId = req.user.id;
      const commentId = req.params.id;
      const { value } = req.body;
      const rate = await commentService.rateComment(commentId, userId, value);
      return res.json(rate);
    } catch (error) {
      next(error);
    }
  }

  async getComments(req, res, next) {
    try {
      const { mangaId, mangaPage } = req.query;
      const comments = await commentService.getComments(mangaId, mangaPage);
      return res.json(comments);
    } catch (error) {
      next(error);
    }
  }
}

export default new CommentController();
