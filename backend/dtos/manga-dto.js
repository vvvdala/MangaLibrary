export default class MangaDto {
  constructor(data = {}){
    Object.assign(this, {
      name: data.name,
      description: data.description,
      authorId: data.authorId,
      typeOfTitleId: data.typeOfTitleId,
      translationStatusId: data.translationStatusId,
      releaseStatusId: data.releaseStatusId,
      genreIds: data.genreIds,
      tagIds: data.tagIds,
    })
  }

  static forCreate(data) {
    if (!data.name || !data.description) { throw new Error("These parameters are required."); }
    return new MangaDto(data);
  }

  static forUpdate(data) {
    return new MangaDto(data);
  }
}
