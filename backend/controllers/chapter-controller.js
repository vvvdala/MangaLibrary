import chapterService from "../service/chapter-service.js";

class ChapterController {
  async addChapter(req, res, next) {
    try {
      const { mangaId, teamId, volume, number } = req.body;
      const pages = req.files;
      const userId = req.user.id;

      const result = await chapterService.addChapter(
        mangaId,
        teamId,
        volume,
        number,
        pages,
        userId,
      );

      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async deleteChapter(req, res, next) {
    try {
      const chapterId = req.params.id;
      const result = await chapterService.deleteChapter(chapterId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  // async editChapter(req, res, next) {
  //   try {
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  async getMangaChapters(req, res, next) {
    try {
      const { id } = req.params;
      const chapters = await chapterService.getMangaChapters(id);
      return res.json(chapters);
    } catch (error) {
      next(error);
    }
  }

  async getChapterPages(req, res, next) {
    try {
      const { id } = req.params;
      const result = await chapterService.getChapterPages(id);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new ChapterController();
