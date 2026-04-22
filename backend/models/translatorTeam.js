import { Model } from "objection";
import User from "./user.js";
import Manga from "./manga.js";

class TranslatorTeam extends Model {
  static get tableName() {
    return "TranslatorTeam";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      users: {
        relation: Model.ManyToManyRelation,
        modelClass: User,
        join: {
          from: "TranslatorTeam.Id",
          through: {
            from: "TranslatorTeamUser.Team_Id",
            to: "TranslatorTeamUser.userId",
            extra: ["Role"],
          },
          to: "users.id",
        },
      },
      mangas: {
        relation: Model.ManyToManyRelation,
        modelClass: Manga,
        join: {
          from: "TranslatorTeam.Id",
          through: {
            from: "MangaTranslators.Team_Id",
            to: "MangaTranslators.Manga_Id",
          },
          to: "Manga.Id",
        },
      },
    };
  }
}

export default TranslatorTeam;
