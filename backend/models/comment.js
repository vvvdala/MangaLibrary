import { Model } from "objection";
import Manga from "./manga.js";
import User from "./user.js";
import MangaPages from "./mangaPages.js";
import CommentVote from "./commentVote.js";

class Comment extends Model {
  static get tableName() {
    return "Comment";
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
          from: "Comment.userId",
          to: "users.id",
        },
      },
      manga: {
        relation: Model.BelongsToOneRelation,
        modelClass: Manga,
        join: {
          from: "Comment.Manga_Id",
          to: "Manga.Id",
        },
      },
      mangaPage: {
        relation: Model.BelongsToOneRelation,
        modelClass: MangaPages,
        join: {
          from: "Comment.MangaPage_Id",
          to: "MangaPages.Id",
        },
      },
      parent: {
        relation: Model.BelongsToOneRelation,
        modelClass: Comment,
        join: {
          from: "Comment.Parent_Id",
          to: "Comment.Id",
        },
      },
      replies: {
        relation: Model.HasManyRelation,
        modelClass: Comment,
        join: {
          from: "Comment.Id",
          to: "Comment.Parent_Id"
        }
      },
      votes: {
        relation: Model.HasManyRelation,
        modelClass: CommentVote,
        join: {
          from: "Comment.Id",
          to: "CommentVote.Comment_Id"
        }
      }
    };
  }
}

export default Comment;
