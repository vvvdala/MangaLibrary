import {Model} from 'objection'
import User from './user.js'

class Token extends Model {
    static get tableName(){
        return 'tokens';
    }

    static get relationMappings(){
        return {
            user: {
                relation: Model.BelongsToOneRelation,
                modelClass: User,
                join: {
                    from: 'tokens.userId',
                    to: 'users.id',
                }
            }
        }
    }
    
}

export default Token;