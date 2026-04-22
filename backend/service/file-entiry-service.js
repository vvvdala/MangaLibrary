import "dotenv/config";
import fileService from "./file-service.js";

class FileEntityService {
  async uploadFile(file, folder) {
    const uploaded = await fileService.uploadFiles([file], folder, true);
    return uploaded[0].url;
  }

  async uploadFiles(files, folder) {
    const uploaded = await fileService.uploadFiles(files, folder, true);
    return uploaded.map((file) => file.url);
  }

  async uploadUserAvatar(file, userId) {
    return await this.uploadFile(file, `users/${userId}/avatar`);
  }

  async uploadTeamAvatar(file, teamId) {
    return await this.uploadFile(file, `teams/${teamId}/avatar`);
  }

  async uploadMangaCover(file, mangaId) {
    return await this.uploadFile(file, `manga/${mangaId}/cover`);
  }

  async uploadMangaPages(files, mangaId, teamId, volume, number) {
    return await this.uploadFiles(
      files,
      `manga/${mangaId}/teams/${teamId}/volume/${volume}/number/${number}`,
    );
  }

  async deleteMangaPages(urls){
    const names = urls.map(url => url.split(`/${process.env.BUCKET_NAME}/`)[1]);
    return await fileService.deleteFiles(names);
  }

  async moveMangaCover(oldPath, newPath) {
    const path = oldPath.split(`/${process.env.BUCKET_NAME}/`)[1];
    return await fileService.moveFile(path, newPath);
  }
}

export default new FileEntityService();
