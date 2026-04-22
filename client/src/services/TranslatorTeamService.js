import $api from "../http";

export default class TranslatorTeamService {
  static async getUserTranslatorTeams() {
    return $api.get("/translator-team");
  }

  static async getTranslatorTeamDetails(teamId) {
    return $api.get(`/translator-team/${teamId}`);
  }

  static async getRole(teamId) {
    return $api.get(`/translator-team/${teamId}/users/role`);
  }

  static async addTranslatorTeam(translatorTeam) {
    const body = translatorTeam;
    return $api.post("/translator-team", body);
  }

  static async editRoleMember(userId, teamId, newRole) {
    const body = { newRole };
    return $api.patch(`/translator-team/${teamId}/users/${userId}/role`, body);
  }

  static async removeMember(userId, teamId) {
    return $api.delete(`/translator-team/${teamId}/users/${userId}`);
  }

  static async addMemberToTeam(user, teamId) {
    const body = { user };
    return $api.post(`/translator-team/${teamId}/users`, body);
  }

  static async editTranslatorTeam(formData, teamId) {
    return $api.post(`/translator-team/${teamId}`, formData);
  }

  static async getTranslatorTeams() {
    return $api.get("/translator-team/all");
  }

  static requestAddTeamToManga(teamId, mangaId, comment = null) {
    const body = { teamId, mangaId, comment };
    return $api.post("/translator-team/attach", body);
  }
}
