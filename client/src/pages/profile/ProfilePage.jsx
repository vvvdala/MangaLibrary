import { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import ObservedLoginForm from "../auth/LoginForm";
import ObservedProfileInformation from "../../components/user/ProfileInformation";
import ObservedLists from "../../components/manga/Lists";
import { useNavigate } from "react-router-dom";
import backgroundProfile from "../../assets/profile-background.jpg";
import styles from "./ProfilePage.module.css";
import Layout from "../../components/layout/Layout";
import Spinner from "../../components/ui/Spinner";

function ProfilePage() {
  const { store, mangaStore, translatorStore } = useContext(Context);
  const [activeTab, setActiveTab] = useState("lists");
  const navigate = useNavigate();

  useEffect(() => {
    if (activeTab === "commands") {
      translatorStore.fetchUserTeams();
    }
  }, [activeTab]);

  if (store.isLoading || translatorStore.isLoading) {
    return <Spinner />;
  }

  if (!store.isAuth) {
    return <ObservedLoginForm />;
  }

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.banner}>
          <img
            src={backgroundProfile}
            alt="banner"
            className={styles.bannerBg}
          />
          <div className={styles.bannerOverlay} />

          <button className={styles.logoutBtn} onClick={() => store.logout()}>
            Logout
          </button>

          <div className={styles.profileHeader}>
            <ObservedProfileInformation store={store} />
          </div>
        </div>

        <div className={styles.tabs}>
          {["lists", "commands"].map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "lists" ? "Lists" : "Teams"}
            </button>
          ))}
        </div>

        <div className={styles.tabContent}>
          {activeTab === "lists" && <ObservedLists mangaStore={mangaStore} />}

          {activeTab === "commands" && (
            <div className={styles.teamsGrid}>
              {translatorStore.userTeams.map((team) => (
                <div
                  key={team.Id}
                  className={styles.teamCard}
                  onClick={() => navigate(`/translator-teams/${team.Id}`)}
                >
                  <img
                    className={styles.teamAvatar}
                    src={team.Avatar_URL}
                    alt={team.Name}
                  />
                  <span className={styles.teamName}>{team.Name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

const ObservedProfilePage = observer(ProfilePage);
export default ObservedProfilePage;
