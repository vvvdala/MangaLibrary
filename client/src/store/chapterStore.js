import { makeAutoObservable } from "mobx";
import ChapterService from "../services/ChapterService";

export default class ChapterStore {
  isLoading = false;
  chapterPages = [];
  isShowChapters = false;

  constructor() {
    makeAutoObservable(this);
  }

  setLoading(bool) {
    this.isLoading = bool;
  }

  setChapterPages(data) {
    this.chapterPages = data;
  }

  setIsShowChapters(bool) {
    this.isShowChapters = bool;
  }

  async addChapter(formData) {
    try {
      const { data } = await ChapterService.addChapter(formData);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async getChapterPages(id) {
    try {
      this.setLoading(true);
      const { data } = await ChapterService.getChapterPages(id);
      console.log(data);
      this.setChapterPages(data);
    } catch (error) {
      console.log(error.response?.data?.message);
    } finally {
      this.setLoading(false);
    }
  }
}
