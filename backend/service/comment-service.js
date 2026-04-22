import Comment from "../models/comment.js";
import CommentVote from "../models/commentVote.js";

class CommentService {
  async addComment(commentDto, userId) {
    const addedComment = await Comment.query().insert({
      Content: commentDto.content,
      Manga_Id: commentDto.mangaId,
      MangaPage_Id: commentDto.mangaPageId,
      Parent_Id: commentDto.parentId,
      userId: userId,
    });

    const commentWithUser = await Comment.query()
      .findById(addedComment.Id)
      .withGraphFetched("[user]")
      .modifyGraph("user", (b) => b.select("id", "name", "avatar"));

    return { ...commentWithUser, rating: 0, replies: [] };
  }

  async editComment(commentId, content) {
    const canEdit = await this.existChild(commentId);
    if (!canEdit) {
      throw new Error("Cannot edit comment with replies");
    }
    const editedComment = await Comment.query().patchAndFetchById(commentId, {
      Content: content,
    });
    return editedComment;
  }

  async deleteComment(commentId) {
    const canDelete = await this.existChild(commentId);
    if (!canDelete) {
      throw new Error("Cannot delete comment with replies");
    }
    const deletedComment = await Comment.query().deleteById(commentId);
    return deletedComment;
  }

  async existChild(commentId) {
    const child = await Comment.query().findOne({ Parent_Id: commentId });
    return !child;
  }

  async rateComment(commentId, userId, value) {
    const existingCommentVote = await CommentVote.query().findOne({
      userId,
      Comment_Id: commentId,
    });
    if (existingCommentVote) {
      const updatedVote = await CommentVote.query().patchAndFetchById(
        existingCommentVote.Id,
        { Value: value },
      );
      return updatedVote;
    } else {
      const newVote = await CommentVote.query().insert({
        Comment_Id: commentId,
        userId,
        Value: value,
      });
      return newVote;
    }
  }

  async getCommentRating(commentId) {
    const votes = await CommentVote.query().where({ Comment_Id: commentId });
    const rating = votes.reduce((acc, r) => acc + r.Value, 0);
    return rating || 0;
  }

  async getComments(mangaId = null, mangaPageId = null) {
    const comments = await Comment.query()
      .where((builder) => {
        if (mangaId) builder.where({ Manga_Id: mangaId });
        if (mangaPageId) builder.where({ MangaPage_Id: mangaPageId });
      })
      .withGraphFetched("[user, votes]")
      .modifyGraph("user", (builder) => {
        builder.select("id", "name", "avatar");
      })
      .select("Comment.*")
      .orderBy("Created_At", "asc");

    const withRating = comments.map((c) => ({
      ...c,
      rating: c.votes?.reduce((acc, v) => acc + v.Value, 0) ?? 0,
      replies: [],
    }));

    return this.buildTree(withRating);
  }

  buildTree(comments) {
    const map = {};
    const roots = [];

    comments.forEach((c) => (map[c.Id] = c));

    comments.forEach((c) => {
      if (c.Parent_Id && map[c.Parent_Id]) {
        map[c.Parent_Id].replies.push(c);
      } else if (!c.Parent_Id) {
        roots.push(c);
      }
    });

    return roots.sort(
      (a, b) => new Date(b.Created_At) - new Date(a.Created_At),
    );
  }
}

export default new CommentService();
