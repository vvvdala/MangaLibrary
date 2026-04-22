import changeRequestService from "../service/change-request-service.js";

class ChangeRequestController {
  async requestCreateManga(req, res, next) {
    try {
      const userId = req.user.id;
      const { comment, ...mangaData } = req.body;
      const coverFile = req.file;

      const addedRequest = await changeRequestService.requestCreateManga(
        userId,
        mangaData,
        comment,
        coverFile
      );
      
      return res.json(addedRequest);
    } catch (error) {
      next(error);
    }
  }

  async requestEditManga(req, res, next) {
    try {
      const userId = req.user.id;
      const mangaId = req.params.id;
      const { comment, ...mangaData } = req.body;
      const coverFile = req.file;
      const addedRequest = await changeRequestService.requestEditManga(
        userId,
        mangaId,
        mangaData,
        comment,
        coverFile,
      );
      return res.json(addedRequest);
    } catch (error) {
      next(error);
    }
  }

  async requestAddTeamToManga(req, res, next) {
    try {
      const userId = req.user.id;
      const { comment, ...teamData } = req.body;
      const addedRequest = await changeRequestService.requestAddTranslatorTeamToManga(
        userId,
        teamData,
        comment
      );
      return res.json(addedRequest);
    } catch (error) {
      next(error);
    }
  }

  async approveRequest(req, res, next) {
    try {
      const requestId = req.params.id;
      const moderatorId = req.user.id;
      const { moderatorComment } = req.body;
      const approvedRequest = await changeRequestService.approveRequest(
        requestId,
        moderatorId,
        moderatorComment
      );
      return res.json(approvedRequest);
    } catch (error) {
      next(error);
    }
  }

  async rejectRequest(req, res, next) {
    try {
      const requestId = req.params.id;
      const moderatorId = req.user.id;
      const { moderatorComment } = req.body;
      const rejectedRequest = await changeRequestService.rejectRequest(
        requestId,
        moderatorId,
        moderatorComment
      );
      return res.json(rejectedRequest);
    } catch (error) {
      next(error);
    }
  }

  async getRequests(req, res, next) {
    try {
      const { status, entityType } = req.query;
      const requests = await changeRequestService.getRequests({
        status,
        entityType,
      });
      return res.json(requests);
    } catch (error) {
      next(error);
    }
  }
}

export default new ChangeRequestController();
