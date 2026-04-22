import { Model } from "objection";

class TranslationStatus extends Model {
  static get tableName() {
    return "TranslationStatus";
  }

  static get idColumn() {
    return "Id";
  }
}

export default TranslationStatus;
