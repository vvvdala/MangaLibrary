import { Model } from "objection";
import Lists from "./lists.js";
import Manga from "./manga.js";

class ListManga extends Model {
  static get tableName() {
    return "ListManga";
  }

  static get idColumn() {
    return ["List_Id", "Manga_Id"];
  }

  static get relationMappings() {
    return {
      list: {
        relation: Model.BelongsToOneRelation,
        modelClass: Lists,
        join: {
          from: "ListManga.List_Id",
          to: "Lists.Id",
        },
      },
      manga: {
        relation: Model.BelongsToOneRelation,
        modelClass: Manga,
        join: {
          from: "ListManga.Manga_Id",
          to: "Manga.Id",
        },
      },
      
    };
  }
}

export default ListManga;
