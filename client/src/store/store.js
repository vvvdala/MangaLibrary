import { makeAutoObservable } from "mobx";
import AuthService from "../services/AuthService";
import ChangeRequestService from "../services/ChangeRequestService";
import axios from "axios";
import { API_URL } from "../http";

export default class Store {
  user = {};
  users = [];
  roles = [];
  requests = [];
  isAuth = false;
  isLoading = false;
  isUsersLoading = false;
  isRolesLoading = false;

  constructor() {
    makeAutoObservable(this);
  }

  setAuth(bool) {
    this.isAuth = bool;
  }

  setUser(user) {
    this.user = user;
  }

  setLoading(bool) {
    this.isLoading = bool;
  }

  setUsers(data) {
    this.users = data;
  }

  setRoles(data) {
    this.roles = data;
  }

  setRequests(data) {
    this.requests = data;
  }

  loginWithGoogle() {
    window.location.href = AuthService.getGoogleAuthUrl();
  }

  async login(email, password) {
    try {
      const response = await AuthService.login(email, password);
      console.log(response);
      localStorage.setItem("token", response.data.accessToken);
      this.setAuth(true);
      this.setUser(response.data.user);
    } catch (error) {
      console.log(error.response?.data?.message);
    }
  }

  async registration(email, password, name) {
    try {
      const response = await AuthService.registration(email, password, name);
      console.log(response);
      localStorage.setItem("token", response.data.accessToken);
      this.setAuth(true);
      this.setUser(response.data.user);
    } catch (error) {
      console.log(error.response?.data?.message);
    }
  }

  async logout() {
    try {
      await AuthService.logout();
      localStorage.removeItem("token");
      this.setAuth(false);
      this.setUser({});
    } catch (error) {
      console.log(error.response?.data?.message);
    }
  }

  async checkAuth() {
    this.setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/refresh`, {
        withCredentials: true,
      });
      console.log(response);
      localStorage.setItem("token", response.data.accessToken);
      this.setAuth(true);
      this.setUser(response.data.user);
    } catch (error) {
      console.log(error.response?.data?.message);
    } finally {
      this.setLoading(false);
    }
  }

  async getUsers() {
    try {
      this.isUsersLoading = true;
      const { data } = await AuthService.getUses();
      console.log(data);
      this.setUsers(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.isUsersLoading = false;
    }
  }

  async fetchRoles() {
    try {
      this.isRolesLoading = true;
      const { data } = await AuthService.getRoles();
      console.log(data);
      this.setRoles(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.isRolesLoading = false;
    }
  }

  async fetchRequests(filters = {}) {
    try {
      this.setLoading(true);
      const { data } = await ChangeRequestService.getRequests(filters);
      console.log(data);
      this.setRequests(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async approveRequest(id) {
    try {
      const { data } = await ChangeRequestService.approveRequest(id);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async rejectRequest(id) {
    try {
      const { data } = await ChangeRequestService.rejectRequest(id);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }
}
