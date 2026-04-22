import TranslatorTeamService from "../services/TranslatorTeamService";
import { makeAutoObservable, runInAction } from "mobx";

export default class TranslatorStore {
  userTeams = [];
  allTeams = [];
  selectedTeam = {};
  isLoading = false;
  isUserRoleLoading = false;
  isTeamsLoading = false;
  userRole = "";

  constructor() {
    makeAutoObservable(this);
  }

  setUserTeams(data) {
    this.userTeams = data;
  }

  setSelectedTeam(data) {
    this.selectedTeam = data;
  }

  setLoading(bool) {
    this.isLoading = bool;
  }

  setTeamsLoading(bool) {
    this.isTeamsLoading = bool;
  }

  setUserRole(data) {
    this.userRole = data;
  }

  setAllTeams(data) {
    this.allTeams = data;
  }

  async fetchUserTeams() {
    try {
      this.setLoading(true);
      const { data } = await TranslatorTeamService.getUserTranslatorTeams();
      console.log(data);
      this.setUserTeams(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async fetchTeamTranslatorDetails(teamId) {
    try {
      this.setLoading(true);
      const { data } =
        await TranslatorTeamService.getTranslatorTeamDetails(teamId);
      console.log(data);
      this.setSelectedTeam(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async fetchUserRole(teamId) {
    try {
      this.isUserRoleLoading = true;
      const { data } = await TranslatorTeamService.getRole(teamId);
      console.log(data);
      this.setUserRole(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.isUserRoleLoading = false;
    }
  }

  async createTranslatorTeam(translatorTeam) {
    try {
      const { data } =
        await TranslatorTeamService.addTranslatorTeam(translatorTeam);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async editRoleMember(userId, teamId, newRole) {
    try {
      const { data } = await TranslatorTeamService.editRoleMember(
        userId,
        teamId,
        newRole,
      );
      console.log(data);
      this.selectedTeam.users = this.selectedTeam.users.map((user) =>
        user.id === userId ? { ...user, Role: newRole } : user,
      );
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async removeMember(userId, teamId) {
    try {
      const { data } = await TranslatorTeamService.removeMember(userId, teamId);
      console.log(data);
      this.selectedTeam.users = this.selectedTeam.users.filter(
        (user) => user.id !== userId,
      );
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async addMemberToTeam(user, teamId) {
    try {
      const { data } = await TranslatorTeamService.addMemberToTeam(
        user,
        teamId,
      );
      console.log(data);
      runInAction(() => {
        const currentIds = new Set(this.selectedTeam.users.map((u) => u.id));
        const newUser = data.users.find((u) => !currentIds.has(u.id));
        if (newUser) {
          this.selectedTeam.users.push(newUser);
        }
      });
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async editTranslatorTeam(formData, teamId) {
    try {
      const { data } = await TranslatorTeamService.editTranslatorTeam(
        formData,
        teamId,
      );
      console.log(data);
      runInAction(() => {
        this.selectedTeam.Name = data.Name;
        this.selectedTeam.Avatar_URL = data.Avatar_URL;
      });
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async fetchTranslatorTeams() {
    try {
      this.setTeamsLoading(true);
      const { data } = await TranslatorTeamService.getTranslatorTeams();
      console.log(data);
      this.setAllTeams(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setTeamsLoading(false);
    }
  }

  async requestAddTeamToManga(teamId, mangaId, comment = null) {
    try {
      const { data } = await TranslatorTeamService.requestAddTeamToManga(
        teamId,
        mangaId,
        comment,
      );
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async checkTeam(mangaTeams) {
    const userTeamIds = new Set(this.userTeams.map((t) => t.Id));
    return mangaTeams.some((team) => userTeamIds.has(team));
  }
}
