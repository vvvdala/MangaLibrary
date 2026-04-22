import { observer } from "mobx-react-lite";
import { useContext, useEffect } from "react";
import { Context } from "../../main";
import CommentItem from "./CommentItem";
import CommentInput from "./CommentInput";
import styles from "./CommentsList.module.css";

function CommentsList({ mangaId = null, mangaPageId = null }) {
  const { commentStore } = useContext(Context);

  useEffect(() => {
    commentStore.fetchComments(mangaId, mangaPageId);
  }, [mangaId, mangaPageId]);

  if (commentStore.isLoadingComments) {
    return <p>Loading...</p>;
  }

  const comments = commentStore.comments;

  return (
    <div>
      <div className={styles.inputWrapper}>
        <CommentInput mangaId={mangaId} mangaPageId={mangaPageId} />
      </div>
      <div className={styles.container}>
        {comments.length === 0 ? (
          <p className={styles.empty}>No comments yet.</p>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.Id}
              comment={comment}
              mangaId={mangaId}
              mangaPageId={mangaPageId}
            />
          ))
        )}
      </div>
    </div>
  );
}

const ObservedComments = observer(CommentsList);
export default ObservedComments;
