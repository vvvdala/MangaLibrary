import { Model } from "objection";

class ReleaseStatus extends Model {
  static get tableName() {
    return "ReleaseStatus";
  }

  static get idColumn() {
    return "Id";
  }
}

export default ReleaseStatus;
