import translatorService from "../service/translator-service.js";
import { can } from "../permissions/persmission-service.js";
import ApiError from "../exceptions/api-error.js";

export default function (action) {
  return async function (req, res, next) {
    const teamId = req.params.teamId;
    const userId = req.user.id;

    const role = await translatorService.getRole(teamId, userId);

    if (!role || !can(role, action)) {
      return next(ApiError.Forbidden());
    }

    next();
  };
}
