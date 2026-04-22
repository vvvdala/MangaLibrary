import User from "../models/user.js";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import tokenService from "./token-service.js";
import MailService from "./mail-service.js";
import UserDto from "../dtos/user-dto.js";
import ApiError from "../exceptions/api-error.js";
import fileEntiryService from "./file-entiry-service.js";
import { permissions } from "../permissions/permissions.js";

class UserService {
  constructor() {
    this.mailService = null;
  }

  getMailService() {
    if (!this.mailService) {
      this.mailService = new MailService();
    }
    return this.mailService;
  }

  async registration(email, password, name) {
    const candidate = await User.query().findOne({ email });
    if (candidate) {
      throw ApiError.BadRequest(`User with ${email} already exists.`);
    }
    const hashPassword = await bcrypt.hash(password, 3);
    const activationLink = uuidv4();
    const user = await User.query().insert({
      name,
      email,
      password: hashPassword,
      activationLink,
    });
    await this.getMailService().sendActivationMail(
      email,
      `${process.env.API_URL}/api/activate/${activationLink}`,
    );
    const userDto = new UserDto(user);
    const tokens = tokenService.generateTokens({
      id: userDto.id,
      email: userDto.email,
      role: userDto.role
    });
    await tokenService.saveToken(userDto.id, tokens.refreshToken);

    return { ...tokens, user: userDto };
  }

  async activate(activationLink) {
    const user = await User.query().findOne({ activationLink });
    if (!user) {
      throw ApiError.BadRequest("Incorrect activation link.");
    }
    await user.$query().patch({ isActivated: true });
  }

  async login(email, password) {
    const user = await User.query().findOne({ email });
    if (!user) {
      throw ApiError.BadRequest(`User with ${email} not found`);
    }
    const isPassEquals = await bcrypt.compare(password, user.password);
    if (!isPassEquals) {
      throw ApiError.BadRequest(`Incorrect password.`);
    }
    const userDto = new UserDto(user);
    const tokens = tokenService.generateTokens({
      id: userDto.id,
      email: userDto.email,
      role: userDto.role
    });

    await tokenService.saveToken(userDto.id, tokens.refreshToken);
    return { ...tokens, user: userDto };
  }

  async logout(refreshToken) {
    const token = await tokenService.removeToken(refreshToken);
    return token;
  }

  async refresh(refreshToken) {
    if (!refreshToken) {
      throw ApiError.UnauthorizedError();
    }

    const userData = tokenService.validateRefreshToken(refreshToken);
    const tokenFromDb = await tokenService.findToken(refreshToken);
    if (!userData || !tokenFromDb) {
      throw ApiError.UnauthorizedError();
    }
    const user = await User.query().findById(userData.id);
    const userDto = new UserDto(user);
    const tokens = tokenService.generateTokens({
      id: userDto.id,
      email: userDto.email,
      role: userDto.role
    });

    await tokenService.saveToken(userDto.id, tokens.refreshToken);
    return { ...tokens, user: userDto };
  }

  async getAllUsers() {
    const users = User.query().select("id", "name", "avatar");
    return users;
  }

  async setRole(userId, role) {
    const user = await User.query().findById(userId);

    if (!user) throw ApiError.BadRequest("User not found");

    return await user.$query().patchAndFetch({ role });
  }

  async editUser(userId, name = null, avatar = null) {
    const user = await User.query().findById(userId);
    const updateData = {};

    if (name) {
      updateData.name = name;
    }

    if (avatar) {
      const newAvatarURL = await fileEntiryService.uploadUserAvatar(
        avatar,
        userId,
      );
      updateData.avatar = newAvatarURL;
    }

    await user.$query().patch(updateData);
    return user;
  }

  async getRoles() {
    return Object.keys(permissions);
  }
}

export default new UserService();
