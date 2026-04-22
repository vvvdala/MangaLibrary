import RatingManga from "../models/ratingManga.js";
import Manga from "../models/manga.js";

class RatingService {
  async rateManga(mangaId, userId, value) {
    const existingRate = await RatingManga.query()
      .where({
        Manga_Id: mangaId,
        userId,
      })
      .first();

    if (existingRate) {
      await this.updateRate(existingRate, value);
    } else {
      await this.addRate(mangaId, userId, value);
    }

    const avgRate = await this.updateRank(mangaId);

    return avgRate;
  }

  async updateRate(existingRate, value) {
    const updatedRate = await RatingManga.query()
      .where({
        Manga_Id: existingRate.Manga_Id,
        userId: existingRate.userId,
      })
      .patch({ Value: value });

    return updatedRate;
  }

  async addRate(mangaId, userId, value) {
    const addedRate = await RatingManga.query().insert({
      Manga_Id: mangaId,
      userId,
      Value: value,
    });

    return addedRate;
  }

  async updateRank(mangaId) {
    const mangaRatings = await RatingManga.query().where("Manga_Id", mangaId);

    if (mangaRatings.length === 0) {
      return 0;
    }

    const sumRatings = mangaRatings.reduce((acc, r) => acc + r.Value, 0);

    const rate = sumRatings / mangaRatings.length;
    await Manga.query().findById(mangaId).patch({ Rate: rate });

    return rate;
  }
}

export default new RatingService();
