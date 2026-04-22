import { useContext, useEffect } from "react";
import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import styles from "./TranslatorTeamsPage.module.css";
import Spinner from "../../components/ui/Spinner";

function TranslatorTeamsPage() {
  const { translatorStore } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    translatorStore.fetchUserTeams();
  }, [translatorStore]);

  if (translatorStore.isLoading) {
    return <Spinner />;
  }

  if (!translatorStore.userTeams.length) {
    return (
      <Layout>
        <div className={styles.page}>
          <div className={styles.empty}>
            <span className={styles.emptyText}>You have no teams yet</span>
            <button
              className={styles.createBtn}
              onClick={() => navigate("/translator-team/create")}
            >
              Create your first team
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Teams</h1>
          <button
            className={styles.createBtn}
            onClick={() => navigate("/translator-team/create")}
          >
            + Create team
          </button>
        </div>

        <div className={styles.grid}>
          {translatorStore.userTeams.map((team) => (
            <div
              key={team.Id}
              className={styles.card}
              onClick={() => navigate(`/translator-teams/${team.Id}`)}
            >
              <img
                className={styles.avatar}
                src={team.Avatar_URL}
                alt={team.Name}
              />
              <span className={styles.name}>{team.Name}</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

const ObservedTranslatorTeamsPage = observer(TranslatorTeamsPage);
export default ObservedTranslatorTeamsPage;
