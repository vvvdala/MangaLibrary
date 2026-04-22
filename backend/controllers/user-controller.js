import { json } from "express";
import userService from "../service/user-service.js";
import { validationResult } from "express-validator";
import ApiError from "../exceptions/api-error.js";

class UserController {
  async registration(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return next(ApiError.BadRequest("Validation error", errors.array()));
      }
      const { email, password, name } = req.body;
      const userData = await userService.registration(email, password, name);
      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.json(userData);
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const userData = await userService.login(email, password);
      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.json(userData);
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res, next) {
    try {
      const { refreshToken } = req.cookies;
      const token = await userService.logout(refreshToken);
      res.clearCookie("refreshToken");
      return res.json(token);
    } catch (error) {
      next(error);
    }
  }

  async activate(req, res, next) {
    try {
      const activationLink = req.params.link;
      await userService.activate(activationLink);
      return res.redirect(process.env.CLIENT_URL);
    } catch (error) {
      next(error);
    }
  }

  async refresh(req, res, next) {
    try {
      const { refreshToken } = req.cookies;
      const userData = await userService.refresh(refreshToken);
      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.json(userData);
    } catch (error) {
      next(error);
    }
  }

  async getUsers(req, res, next) {
    try {
      const users = await userService.getAllUsers();
      return res.json(users);
    } catch (error) {
      next(error);
    }
  }

  async socialAuth(req, res, next) {
    try {
      const { user, tokens } = req.user;
      res.cookie("refreshToken", tokens.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.redirect(
        `${process.env.CLIENT_URL}/auth/google/callback?accessToken=${tokens.accessToken}`,
      );
    } catch (error) {
      next(error);
    }
  }

  async makeAdmin(req, res, next) {
    try {
      const userId = req.params.id;

      const updated = await userService.setRole(userId, "admin");

      return res.json(updated);
    } catch (error) {
      next(error);
    }
  }

  async editUser(req, res, next) {
    try {
      const userId = req.params.id;
      const avatar = req.file;
      const { name } = req.body;
      const updatedUser = await userService.editUser(userId, name, avatar);

      return res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  }

  async getRoles(req, res, next) {
    try {
      const result = await userService.getRoles();
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
