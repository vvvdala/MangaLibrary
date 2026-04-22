import ApiError from "../exceptions/api-error.js";
import tokenService from "../service/token-service.js";

export default function (req, res, next) {
  try {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader) {
      req.user = null;
      return next();
    }
    
    const accessToken = authorizationHeader.split(" ")[1];
    if (!accessToken) {
      req.user = null;
      return next();
    }

    const userData = tokenService.validateAccessToken(accessToken);
    req.user = userData || null;

    next();
  } catch (error) {
    return next(ApiError.UnauthorizedError());
  }
}
