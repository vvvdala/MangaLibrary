import translatorService from "../service/translator-service.js";

class TranslatorController {
  async addTranslatorTeam(req, res, next) {
    try {
      const userId = req.user.id;
      const { name, users } = req.body;
      console.log(typeof users, users);
      const avatar = req.file;
      console.log(req.file);
      const addedTeam = await translatorService.addTranslatorTeam(
        name,
        userId,
        users,
        avatar,
      );
      return res.json(addedTeam);
    } catch (error) {
      next(error);
    }
  }

  async addUserToTranslatorTeam(req, res, next) {
    try {
      const teamId = req.params.teamId;
      const { user } = req.body;
      const addedUser = await translatorService.addMembersToTeam(user, teamId);
      return res.json(addedUser);
    } catch (error) {
      next(error);
    }
  }

  async removeMember(req, res, next) {
    try {
      const { userId, teamId } = req.params;
      const result = await translatorService.removeMember(teamId, userId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async editRoleMember(req, res, next) {
    try {
      const { userId, teamId } = req.params;
      const { newRole } = req.body;
      const result = await translatorService.editRoleMember(
        teamId,
        userId,
        newRole,
      );
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getUserTranslatorTeams(req, res, next) {
    try {
      const userId = req.user.id;
      const result = await translatorService.getUserTranslatorTeams(userId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getTranslatorTeamDetails(req, res, next) {
    try {
      const { teamId } = req.params;
      const result = await translatorService.getTranslatorTeamDetails(teamId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getRole(req, res, next) {
    try {
      const { teamId } = req.params;
      const userId = req.user.id;
      const result = await translatorService.getRole(teamId, userId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async editTranslatorTeam(req, res, next) {
    try {
      const teamId = req.params.teamId;
      const avatar = req.file;
      const { name } = req.body;
      const result = await translatorService.editTranslatorTeam(
        teamId,
        name,
        avatar,
      );
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getTranslatorTeams(req, res, next) {
    try {
      const result = await translatorService.getTranslatorTeams();
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new TranslatorController();
