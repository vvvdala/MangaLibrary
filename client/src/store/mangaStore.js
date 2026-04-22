import { makeAutoObservable } from "mobx";
import MangaService from "../services/MangaService";

export default class MangaStore {
  mangas = [];
  listsNames = [];
  listContent = [];
  isLoading = false;
  isLoadingChapters = false;
  isLoadingListsName = false;
  isLoadingListContent = false;

  filter = {
    search: "",
    typeOfTitle: [],
    translationStatus: [],
    releaseStatus: [],
    genres: [],
    tags: [],
  };
  filtersFromDb = {};
  selectedManga = null;
  chapters = [];
  mangaCharacteristics = {};

  constructor() {
    makeAutoObservable(this);
  }

  setMangas(mangas) {
    this.mangas = mangas;
  }

  setLoading(bool) {
    this.isLoading = bool;
  }

  setFilter(key, value) {
    if (Array.isArray(this.filter[key])) {
      this.filter[key] = [...value];
    } else {
      this.filter[key] = value;
    }
  }

  setFiltersFromDb(filters) {
    this.filtersFromDb = filters;
  }

  setSelectedManga(data) {
    this.selectedManga = data;
  }

  setChapters(data) {
    this.chapters = data;
  }

  setListsName(data) {
    this.listsNames = data;
  }

  setListContent(data) {
    this.listContent = data;
  }

  setMangaCharacteristics(data) {
    this.mangaCharacteristics = data;
  }

  matchesSearch(manga) {
    return (
      !this.filter.search ||
      manga.Name.toLowerCase().includes(this.filter.search.toLowerCase())
    );
  }

  matchesTypeOfTitle(manga) {
    return (
      this.filter.typeOfTitle.length === 0 ||
      this.filter.typeOfTitle.includes(manga.typeOfTitle.Type)
    );
  }

  matchesTranslationStatus(manga) {
    return (
      this.filter.translationStatus.length === 0 ||
      this.filter.translationStatus.includes(manga.translationStatus.Status)
    );
  }

  matchesReleaseStatus(manga) {
    return (
      this.filter.releaseStatus.length === 0 ||
      this.filter.releaseStatus.includes(manga.releaseStatus.Status)
    );
  }

  matchesGenres(manga) {
    return (
      this.filter.genres.length === 0 ||
      this.filter.genres.every((genre) =>
        manga.genres.map((g) => g.Name).includes(genre),
      )
    );
  }

  matchesTags(manga) {
    return (
      this.filter.tags.length === 0 ||
      this.filter.tags.every((tag) =>
        manga.tags.map((t) => t.Name).includes(tag),
      )
    );
  }

  sortChapters(bool) {
    this.chapters = [...this.chapters].sort((a, b) => {
      if (bool) {
        if (a.Volume !== b.Volume) {
          return a.Volume - b.Volume;
        }
        return a.Number - b.Number;
      } else {
        if (a.Volume !== b.Volume) {
          return b.Volume - a.Volume;
        }
        return b.Number - a.Number;
      }
    });
  }

  clearListContent() {
    this.listContent = [];
  }

  get filteredMangas() {
    return this.mangas.filter(
      (manga) =>
        this.matchesSearch(manga) &&
        this.matchesGenres(manga) &&
        this.matchesReleaseStatus(manga) &&
        this.matchesTags(manga) &&
        this.matchesTranslationStatus(manga) &&
        this.matchesTypeOfTitle(manga),
    );
  }

  async fetchFilters() {
    try {
      this.setLoading(true);
      const { data } = await MangaService.getFilters();
      console.log(data);
      this.setFiltersFromDb(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async fetchMangas() {
    try {
      this.setLoading(true);
      const { data } = await MangaService.getMangas();
      console.log(data);
      this.setMangas(data || []);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async fetchMangaDetails(id) {
    try {
      this.setLoading(true);
      const { data } = await MangaService.getMangaDetails(id);
      console.log(data);
      this.setSelectedManga(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async fetchChapters(id) {
    try {
      this.isLoadingChapters = true;
      const { data } = await MangaService.getMangaChapters(id);
      console.log(data);
      this.setChapters(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.isLoadingChapters = false;
    }
  }

  async fetchListsNames() {
    try {
      this.isLoadingListsName = true;
      const { data } = await MangaService.getListsNames();
      console.log(data);
      this.setListsName(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.isLoadingListsName = false;
    }
  }

  async fetchListContent(id) {
    try {
      this.isLoadingListContent = true;
      const { data } = await MangaService.getListContent(id);
      console.log(data);
      this.setListContent(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.isLoadingListContent = false;
    }
  }

  async editList(id, name) {
    try {
      const { data } = await MangaService.editList(id, name);
      console.log(data);
      this.listsNames = this.listsNames.map((listName) =>
        listName.Id === id ? { ...listName, Name: data.name } : listName,
      );
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async deleteList(id) {
    try {
      const { data } = await MangaService.deleteList(id);
      console.log(data);
      this.listsNames = this.listsNames.filter(
        (listName) => listName.Id !== id,
      );
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async addList(name) {
    try {
      const { data } = await MangaService.addList(name);
      console.log(data);
      this.listsNames = [...this.listsNames, { Id: data.Id, Name: data.Name }];
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async addMangaToList(listId, mangaId) {
    try {
      const { data } = await MangaService.addMangaToList(listId, mangaId);

      if (this.selectedManga) {
        this.selectedManga.listName = data.listName;
      }

      this.listContent = this.listContent.filter(
        (manga) => manga.MangaId !== mangaId,
      );
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async fetchMangaCharacteristics() {
    try {
      this.setLoading(true);
      const { data } = await MangaService.getMangaCharacteristics();
      console.log(data);
      this.setMangaCharacteristics(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async createManga(formData) {
    try {
      const { data } = await MangaService.requestAddManga(formData);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async editManga(id, formData) {
    try {
      const { data } = await MangaService.requestEditManga(id, formData);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }
}
