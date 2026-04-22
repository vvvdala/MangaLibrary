import { Model } from "objection";
import Manga from "./manga.js";

class Genre extends Model {
  static get tableName() {
    return "Genre";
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
          from: "Genre.Id",
          through: {
            from: "MangaGenre.Genre_Id",
            to: "MangaGenre.Manga_Id",
          },
          to: "Manga.Id",
        },
      },
    };
  }
}

export default Genre;
