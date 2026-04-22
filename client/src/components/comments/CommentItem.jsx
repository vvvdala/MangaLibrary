import { useContext, useState } from "react";
import CommentInput from "./CommentInput";
import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import styles from "./CommentItem.module.css";

const CommentItem = observer(function CommentItem({
  comment,
  mangaId,
  mangaPageId,
}) {
  const { commentStore } = useContext(Context);
  const [isReplyTo, setIsReplyTo] = useState(false);

  const rateComment = async (id, value) => {
    await commentStore.rateComment(id, value);
  };

  return (
    <div
      className={`${styles.comment} ${(comment.replies || []).length > 0 ? styles.hasReplies : ""}`}
    >
      <div className={styles.commentHeader}>
        <img
          className={styles.avatar}
          src={comment.user?.avatar}
          alt={comment.user?.id || "user"}
        />
        <h3 className={styles.username}>{comment.user?.name || "Unknown"}</h3>
        <p className={styles.date}>
          {new Date(comment.Created_At).toLocaleDateString()}
        </p>
      </div>

      <p className={styles.content}>{comment.Content}</p>

      <div className={styles.actions}>
        <div className={styles.ratingBtns}>
          <button
            className={styles.ratingBtn}
            onClick={() => rateComment(comment.Id, 1)}
          >
            &uarr;
          </button>
          <span className={styles.ratingCount}>{comment.rating ?? 0}</span>
          <button
            className={styles.ratingBtn}
            onClick={() => rateComment(comment.Id, -1)}
          >
            &darr;
          </button>
        </div>
        <button
          className={styles.replyBtn}
          onClick={() => setIsReplyTo((prev) => !prev)}
        >
          Reply
        </button>
      </div>

      {isReplyTo && (
        <CommentInput
          mangaId={mangaId}
          mangaPageId={mangaPageId}
          parentId={comment.Id}
          setIsReplyTo={setIsReplyTo}
        />
      )}

      {(comment.replies || []).length > 0 && (
        <div className={styles.thread}>
          <div className={styles.replies}>
            {comment.replies.map((reply) => (
              <CommentItem
                key={reply.Id}
                comment={reply}
                mangaId={mangaId}
                mangaPageId={mangaPageId}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

export default CommentItem;
