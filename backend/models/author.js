import { Model } from "objection";

class Author extends Model {
  static get tableName() {
    return "Author";
  }

  static get idColumn() {
    return "Id";
  }
}

export default Author;
