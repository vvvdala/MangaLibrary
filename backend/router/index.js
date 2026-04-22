import { Router } from "express";
import userController from "../controllers/user-controller.js";
import mangaController from "../controllers/manga-controller.js";
import listController from "../controllers/list-controller.js";
import commentController from "../controllers/comment-controller.js";
import changeRequestController from "../controllers/change-request-controller.js";
import translatorController from "../controllers/translator-controller.js";
import chapterController from "../controllers/chapter-controller.js";
import { body } from "express-validator";
import authMiddleware from "../middlewares/auth-middleware.js";
import adminMiddleware from "../middlewares/admin-middleware.js";
import teamMiddleware from "../middlewares/team-middleware.js";
import optionalAuthMiddleware from "../middlewares/optional-auth-middleware.js";
import {
  uploadSingleCover,
  uploadSingleAvatar,
  uploadMangaPages,
} from "../middlewares/upload-middleware.js";
import formParser from "../middlewares/form-parser.js";
import passport from "passport";

const router = new Router();

// user
router.post(
  "/registration",
  body("email").isEmail(),
  body("password").isLength({ min: 3, max: 32 }),
  userController.registration,
);
router.post("/login", userController.login);
router.post("/logout", userController.logout);
router.get("/activate/:link", userController.activate);
router.get("/refresh", userController.refresh);
router.get("/users", authMiddleware, userController.getUsers);
router.get(
  "/google",
  passport.authenticate("google", { scope: ["email", "profile"] }),
);
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  userController.socialAuth,
);
router.patch("/users/:id/make-admin", userController.makeAdmin);
router.post(
  "/user/:id",
  authMiddleware,
  uploadSingleAvatar,
  formParser,
  userController.editUser,
);
router.get("/roles", authMiddleware, userController.getRoles);

// requests
// manga
router.post(
  "/manga",
  authMiddleware,
  uploadSingleCover,
  formParser,
  changeRequestController.requestCreateManga,
);
router.post(
  "/manga/:id",
  authMiddleware,
  uploadSingleCover,
  formParser,
  changeRequestController.requestEditManga,
);
router.patch(
  "/request/approve/:id",
  authMiddleware,
  adminMiddleware,
  changeRequestController.approveRequest,
);
router.patch(
  "/request/reject/:id",
  authMiddleware,
  adminMiddleware,
  changeRequestController.rejectRequest,
);
router.get(
  "/request",
  authMiddleware,
  adminMiddleware,
  changeRequestController.getRequests,
);

// translator team
router.post(
  "/translator-team/attach",
  authMiddleware,
  changeRequestController.requestAddTeamToManga,
);

// manga
router.get("/get-mangas", optionalAuthMiddleware, mangaController.getMangas);
router.put("/rate-manga/:id", authMiddleware, mangaController.rateManga);
router.get("/get-filters", mangaController.getMangaFilters);
router.get(
  "/manga-characteristics",
  authMiddleware,
  mangaController.getMangaCharacteristics,
);
router.get(
  "/manga/:id",
  optionalAuthMiddleware,
  mangaController.getMangaDetails,
);

// lists
router.post("/lists", authMiddleware, listController.addList);
router.patch("/lists/:id", authMiddleware, listController.editList);
router.delete("/lists/:id", authMiddleware, listController.deleteList);
router.post(
  "/lists/:listId/manga",
  authMiddleware,
  listController.addMangaToList,
);
router.delete(
  "/lists/:listId/manga/:mangaId",
  authMiddleware,
  listController.deleteMangaFromList,
);
router.get("/lists", authMiddleware, listController.getUserList);
router.get("/lists/:id/manga", authMiddleware, listController.getListContent);

// comments
router.post("/comments", authMiddleware, commentController.addComment);
router.patch("/comments/:id", authMiddleware, commentController.editComment);
router.delete("/comments/:id", authMiddleware, commentController.deleteComment);
router.post(
  "/comments/:id/rate",
  authMiddleware,
  commentController.rateComment,
);
router.get("/comments", commentController.getComments);

// translator-team
router.post(
  "/translator-team",
  uploadSingleAvatar,
  authMiddleware,
  formParser,
  translatorController.addTranslatorTeam,
);
router.post(
  "/translator-team/:teamId/users",
  authMiddleware,
  teamMiddleware("team:add-users"),
  translatorController.addUserToTranslatorTeam,
);
router.delete(
  "/translator-team/:teamId/users/:userId",
  authMiddleware,
  teamMiddleware("team:remove-user"),
  translatorController.removeMember,
);
router.patch(
  "/translator-team/:teamId/users/:userId/role",
  authMiddleware,
  teamMiddleware("team:edit-role"),
  translatorController.editRoleMember,
);
router.get(
  "/translator-team/:teamId/users/role",
  authMiddleware,
  translatorController.getRole,
);
router.post(
  "/translator-team/:teamId",
  authMiddleware,
  uploadSingleAvatar,
  formParser,
  translatorController.editTranslatorTeam,
);
router.get(
  "/translator-team",
  authMiddleware,
  translatorController.getUserTranslatorTeams,
);
router.get(
  "/translator-team/all",
  authMiddleware,
  translatorController.getTranslatorTeams,
);
router.get(
  "/translator-team/:teamId",
  translatorController.getTranslatorTeamDetails,
);

// chapter
router.post(
  "/chapter",
  authMiddleware,
  uploadMangaPages,
  formParser,
  chapterController.addChapter,
);
router.delete("/chapter/:id", authMiddleware, chapterController.deleteChapter);
router.get("/manga/:id/chapters", chapterController.getMangaChapters);
router.get("/chapter/:id", chapterController.getChapterPages);

export default router;
