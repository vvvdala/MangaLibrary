import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import { useContext, useState } from "react";
import styles from "./CommentInput.module.css";

const CommentInput = observer(function CommentInput({
  mangaId = null,
  mangaPageId = null,
  parentId = null,
  setIsReplyTo,
}) {
  const { commentStore, store } = useContext(Context);
  const [comment, setComment] = useState({
    mangaId,
    mangaPageId,
    parentId,
    content: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setComment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addComment = async () => {
    await commentStore.addComment(comment);
    commentStore.fetchComments(mangaId, mangaPageId);
    setComment((prev) => ({
      ...prev,
      content: "",
    }));
    if (setIsReplyTo) setIsReplyTo(false);
  };

  return (
    <>
      <div className={styles.wrapper}>
        <textarea
          className={`${styles.textarea} ${store.isAuth ? styles.unauthorized : ""}`}
          value={comment.content}
          name="content"
          onChange={handleChange}
          placeholder={
            !store.isAuth ? "Login to write a comment..." : "Comment..."
          }
          disabled={!store.isAuth}
        ></textarea>
        <button
          className={styles.sendBtn}
          onClick={addComment}
          disabled={!store.isAuth}
        >
          Send
        </button>
      </div>
    </>
  );
});

export default CommentInput;
