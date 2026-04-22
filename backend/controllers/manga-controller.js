import { json } from "express";
import mangaService from "../service/manga-service.js";
import ratingService from "../service/rating-service.js";
import MangaDto from "../dtos/manga-dto.js";

class MangaController {
  async getMangas(req, res, next) {
    try {
      const userId = req.user?.id || null;
      const mangas = await mangaService.getMangas(userId);
      return res.json(mangas);
    } catch (error) {
      next(error);
    }
  }

  async rateManga(req, res, next) {
    try {
      const mangaId = req.params.id;
      const userId = req.user.id;
      const { value } = req.body;
      const addedRate = await ratingService.rateManga(mangaId, userId, value);
      return res.json(addedRate);
    } catch (error) {
      next(error);
    }
  }

  async getMangaFilters(req, res, next) {
    try {
      const result = await mangaService.getMangaFilters();
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getMangaDetails(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user?.id || null;
      const manga = await mangaService.getMangaDetails(id, userId);
      return res.json(manga);
    } catch (error) {
      next(error);
    }
  }

  async getMangaCharacteristics(req, res, next) {
    try {
      const result = await mangaService.getMangaСharacteristics();
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new MangaController();
