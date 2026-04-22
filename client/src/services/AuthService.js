import $api from "../http";
import { API_URL } from "../http";

export default class AuthService {
  static async login(email, password) {
    return $api.post("/login", { email, password });
  }

  static async registration(email, password, name) {
    console.log("Sending data:", { email, password, name });
    return $api.post("/registration", { email, password, name });
  }

  static async logout() {
    return $api.post("/logout");
  }

  static getGoogleAuthUrl() {
    return `${API_URL}/google`;
  }

  static getUses() {
    return $api.get("/users");
  }

  static getRoles() {
    return $api.get("/roles");
  }

  
}
