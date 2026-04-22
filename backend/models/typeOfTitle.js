import { Model } from "objection";

class TypeOfTitle extends Model {
  static get tableName() {
    return "TypeOfTitle";
  }

  static get idColumn() {
    return "Id";
  }
}

export default TypeOfTitle;
