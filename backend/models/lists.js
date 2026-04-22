import { Model } from "objection";
import User from "./user.js";

class Lists extends Model {
  static get tableName() {
    return "Lists";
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
          from: "Lists.userId",
          to: "users.id",
        },
      },
      
    };
  }
}

export default Lists;
