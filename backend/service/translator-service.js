import "dotenv/config";
import TranslatorTeam from "../models/translatorTeam.js";
import fileEntiryService from "./file-entiry-service.js";

class TranslatorService {
  async addTranslatorTeam(name, creatorId, otherUsers = [], avatar = null) {
    const team = await TranslatorTeam.query().insert({
      Name: name,
      Avatar_URL: `https://storage.googleapis.com/${process.env.BUCKET_NAME}/teams/default.webp`,
    });

    if (avatar) {
      const avatarUrl = await fileEntiryService.uploadTeamAvatar(
        avatar,
        team.Id,
      );
      await team.$query().patch({ Avatar_URL: avatarUrl });
    }

    await team.$relatedQuery("users").relate({
      id: creatorId,
      Role: "Admin",
    });

    if (otherUsers.length > 0) {
      await team.$relatedQuery("users").relate(
        otherUsers.map((userId) => ({
          id: Number(userId),
          Role: "Moderator",
        })),
      );
    }

    return await TranslatorTeam.query()
      .findById(team.Id)
      .withGraphFetched("users")
      .modifyGraph("users", (builder) => {
        builder.select("id", "name", "avatar");
      });
  }

  async editTranslatorTeam(teamId, name = null, avatar = null) {
    const team = await TranslatorTeam.query().findById(teamId);

    const updateData = {};
    if (name) {
      updateData.Name = name;
    }

    if (avatar) {
      const newAvatarURL = await fileEntiryService.uploadTeamAvatar(
        avatar,
        teamId,
      );
      updateData.Avatar_URL = newAvatarURL;
    }

    await team.$query().patch(updateData);

    return team;
  }

  async addMembersToTeam(user, teamId) {
    const team = await TranslatorTeam.query().findById(teamId);

    await team.$relatedQuery("users").relate({
      id: user.userId,
      Role: user.role || "Moderator",
    });

    return await TranslatorTeam.query()
      .findById(teamId)
      .withGraphFetched("users")
      .modifyGraph("users", (builder) => {
        builder.select("id", "name", "avatar", "Role");
      });
  }

  async removeMember(teamId, userId) {
    await TranslatorTeam.relatedQuery("users")
      .for(teamId)
      .where("userId", userId)
      .unrelate();
    return { success: true };
  }

  async addTeamToManga(teamId, mangaId) {
    await TranslatorTeam.relatedQuery("mangas").for(teamId).relate(mangaId);
    return { success: true };
  }

  async editRoleMember(teamId, userId, newRole) {
    const team = await TranslatorTeam.query().findById(teamId);

    await team
      .$relatedQuery("users")
      .patch({ Role: newRole })
      .where("userId", userId);

    return await TranslatorTeam.query()
      .findById(team.Id)
      .withGraphFetched("users")
      .modifyGraph("users", (builder) => {
        builder.select("id", "name", "avatar");
      });
  }

  async getUserTranslatorTeams(userId) {
    return await TranslatorTeam.query()
      .joinRelated("users")
      .where("users.id", userId);
  }

  async getTranslatorTeamDetails(teamId) {
    return await TranslatorTeam.query()
      .findById(teamId)
      .withGraphFetched("[users, mangas]")
      .modifyGraph("users", (builder) => {
        builder.select("id", "name", "Role", "avatar");
      });
  }

  async getRole(teamId, userId) {
    const result = await TranslatorTeam.relatedQuery("users")
      .for(teamId)
      .where("users.id", userId)
      .select("TranslatorTeamUser.Role")
      .first();
    return result?.Role;
  }

  async getTranslatorTeams() {
    return await TranslatorTeam.query();
  }

  
}

export default new TranslatorService();
