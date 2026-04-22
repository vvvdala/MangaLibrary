import { Model } from "objection";
import Chapter from "./chapter.js";

class MangaPages extends Model {
  static get tableName() {
    return "MangaPages";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      chapter: {
        relation: Model.BelongsToOneRelation,
        modelClass: Chapter,
        join: {
          from: "MangaPages.Chapter_Id",
          to: "Chapter.Id",
        },
      },
    };
  }
}

export default MangaPages;
