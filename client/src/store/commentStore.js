import { makeAutoObservable } from "mobx";
import CommentService from "../services/CommentService";

export default class CommentStore {
  comments = [];
  isLoading = false;

  constructor() {
    makeAutoObservable(this);
  }

  setComments(data) {
    this.comments = data;
  }

  setLoading(bool) {
    this.isLoading = bool;
  }

  async fetchComments(mangaId = null, mangaPageId = null) {
    try {
      this.setLoading(true);
      this.setComments([]);
      const { data } = await CommentService.getComments(mangaId, mangaPageId);
      console.log(data);
      this.setComments(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      this.setLoading(false);
    }
  }

  async addComment(comment) {
    try {
      const { data } = await CommentService.addComment(comment);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  async rateComment(id, value) {
    try {
      const { data } = await CommentService.rateComment(id, value);
      this.comments = this.updateComments(this.comments, id, data.Value);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  updateComments(comments, id, newVote) {
    return comments.map((comment) => {
      if (comment.Id === id) {
        return { ...comment, rating: newVote };
      }

      if (comment.replies?.length) {
        return {
          ...comment,
          replies: this.updateComments(comment.replies, id, newVote),
        };
      }

      return comment;
    });
  }

  
}
