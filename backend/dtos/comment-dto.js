export default class CommentDto {
  constructor(data = {}) {
    Object.assign(this, {
        content: data.content,
        mangaId: data.mangaId ?? null,
        mangaPageId: data.mangaPageId ?? null,
        parentId: data.parentId ?? null
    });
  }
}
