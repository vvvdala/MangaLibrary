import { Model } from "objection";
import User from "./user.js";
import Manga from "./manga.js";

class RatingManga extends Model {
  static get tableName() {
    return "RatingManga";
  }

  static get idColumn() {
    return ["Manga_Id", "userId"];
  }

  static get relationMappings() {
    return {
      manga: {
        relation: Model.BelongsToOneRelation,
        modelClass: Manga,
        join: {
          from: "RatingManga.Manga_Id",
          to: "Manga.Id",
        },
      },
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "RatingManga.userId",
          to: "users.id",
        },
      },
    };
  }
}

export default RatingManga;
