import jwt from "jsonwebtoken";
import Token from "../models/token.js";

class TokenService {
  generateTokens(payload) {
    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
      expiresIn: "30min",
    });
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
      expiresIn: "30d",
    });
    return {
      accessToken,
      refreshToken,
    };
  }

  validateAccessToken(token) {
    try {
      const userData = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
      return userData;
    } catch (error) {
      return null;
    }
  }

  validateRefreshToken(token) {
    try {
      const userData = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
      return userData;
    } catch (error) {
      return null;
    }
  }

  async saveToken(userId, refreshToken) {
    const tokenData = await Token.query().findOne({ userId });
    if (tokenData) {
      await tokenData.$query().patch({ refreshToken });
      return tokenData;
    }

    const token = await Token.query().insert({ userId, refreshToken });
    return token;
  }

  async removeToken(refreshToken) {
    const token = await Token.query().findOne({ refreshToken });
    if (token) {
      await token.$query().delete();
      return token;
    }
    return null;
  }

  async findToken(refreshToken) {
    const token = await Token.query().findOne({ refreshToken });
    return token;
  }
}

export default new TokenService();
