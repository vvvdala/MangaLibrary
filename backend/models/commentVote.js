import { Model } from "objection";
import User from "./user.js";
import Comment from "./comment.js";

class CommentVote extends Model {
  static get tableName() {
    return "CommentVote";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
       user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "CommentVote.userId",
          to: "users.id",
        },
      },
      comment: {
        relation: Model.BelongsToOneRelation,
        modelClass: Comment,
        join: {
          from: "CommentVote.Comment_Id",
          to: "Comment.Id",
        },
      },
    };
  }
}

export default CommentVote;
