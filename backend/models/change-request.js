import { Model } from "objection";
import User from "./user.js";

class ChangeRequest extends Model {
  static get tableName() {
    return "ChangeRequest";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "ChangeRequest.userId",
          to: "users.id",
        },
      },
      admin: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "ChangeRequest.Moderator_Id",
          to: "users.id",
        },
      },
     
    };
  }
}

export default ChangeRequest;
