import { Model } from "objection";
import Manga from "./manga.js";

class Tag extends Model {
  static get tableName() {
    return "Tag";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      manga: {
        relation: Model.ManyToManyRelation,
        modelClass: Manga,
        join: {
          from: "Tag.Id",
          through: {
            from: "MangaTag.Tag_Id",
            to: "MangaTag.Manga_Id",
          },
          to: "Manga.Id",
        },
      },
    };
  }
}

export default Tag;
