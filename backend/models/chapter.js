import { Model } from "objection";
import Manga from "./manga.js";
import TranslatorTeam from "./translatorTeam.js";

class Chapter extends Model {
  static get tableName() {
    return "Chapter";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      manga: {
        relation: Model.BelongsToOneRelation,
        modelClass: Manga,
        join: {
          from: "Chapter.Manga_Id",
          to: "Manga.Id",
        },
      },
      team: {
        relation: Model.BelongsToOneRelation,
        modelClass: TranslatorTeam,
        join: {
          from: "Chapter.Team_Id",
          to: "TranslatorTeam.Id",
        },
      },
    };
  }
}

export default Chapter;
