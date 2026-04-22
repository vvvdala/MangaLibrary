import { Model } from "objection";
import ReleaseStatus from "./releaseStatus.js";
import Author from "./author.js";
import TranslationStatus from "./translationStatus.js";
import TypeOfTitle from "./typeOfTitle.js";
import Genre from "./genre.js";
import Tag from "./tag.js";
import TranslatorTeam from "./translatorTeam.js";

class Manga extends Model {
  static get tableName() {
    return "Manga";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      author: {
        relation: Model.BelongsToOneRelation,
        modelClass: Author,
        join: {
          from: 'Manga.Author_Id',
          to: 'Author.Id',
        },
      },
      typeOfTitle: {
        relation: Model.BelongsToOneRelation,
        modelClass: TypeOfTitle,
        join: {
          from: 'Manga.TypeOfTitle_Id',
          to: 'TypeOfTitle.Id',
        },
      },
      translationStatus: {
        relation: Model.BelongsToOneRelation,
        modelClass: TranslationStatus,
        join: {
          from: 'Manga.TranslationStatus_Id',
          to: 'TranslationStatus.Id',
        },
      },
      releaseStatus: {
        relation: Model.BelongsToOneRelation,
        modelClass: ReleaseStatus,
        join: {
          from: 'Manga.ReleaseStatus_Id',
          to: 'ReleaseStatus.Id',
        },
      },
      genres: {
        relation: Model.ManyToManyRelation,
        modelClass: Genre,
        join: {
            from: 'Manga.Id',
            through: {
                from: 'MangaGenre.Manga_Id',
                to: 'MangaGenre.Genre_Id',
            },
            to: 'Genre.Id'
        }
      },
      tags: {
        relation: Model.ManyToManyRelation,
        modelClass: Tag,
        join: {
            from: 'Manga.Id',
            through: {
                from: 'MangaTag.Manga_Id',
                to: 'MangaTag.Tag_Id',
            },
            to: 'Tag.Id'
        }
      },
      translatorTeams: {
        relation: Model.ManyToManyRelation,
        modelClass: TranslatorTeam,
        join: {
          from: 'Manga.Id',
          through: {
            from: "MangaTranslators.Manga_Id",
            to: "MangaTranslators.Team_Id",
          },
          to: "TranslatorTeam.Id"
        }
      }
    };
  }
}

export default Manga;
