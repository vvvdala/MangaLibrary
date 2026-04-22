import $api from "../http";

export default class ChangeRequestService {
  static async getRequests(filters = {}) {
    return $api.get("/request", { params: filters });
  }

  static async approveRequest(id) {
    return $api.patch(`/request/approve/${id}`);
  }

  static async rejectRequest(id) {
    return $api.patch(`/request/reject/${id}`);
  }
}
