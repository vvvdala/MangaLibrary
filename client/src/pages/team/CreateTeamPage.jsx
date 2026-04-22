import { useEffect, useState } from "react";
import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import { useContext } from "react";
import toast from "react-hot-toast";
import Select from "react-select";
import styles from "./CreateTeamPage.module.css";
import Layout from "../../components/layout/Layout";
import selectStyles from "../../styles/singleSelectStyles";
import Spinner from "../../components/ui/Spinner";

function CreateTeamPage() {
  const { store, translatorStore } = useContext(Context);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [translatorTeam, setTranslatorTeam] = useState({
    name: "",
    avatar: null,
    otherUsers: [],
  });
  const usersOptions = store.users
    .filter((u) => u.id !== store.user.id)
    .map((user) => ({
      value: user.id,
      label: user.name,
    }));

  useEffect(() => {
    store.getUsers();
  }, [store]);

  if (store.isUsersLoading) {
    return <Spinner />;
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarPreview(URL.createObjectURL(file));
    setTranslatorTeam((prev) => ({ ...prev, avatar: file }));
  };

  const handleAddTranslatorTeam = async () => {
    try {
      const formData = new FormData();
      formData.append("name", translatorTeam.name);
      formData.append("creatorId", store.user.id);
      if (translatorTeam.avatar) {
        formData.append("avatar", translatorTeam.avatar);
      }
      translatorTeam.otherUsers.forEach((id) => {
        formData.append("users[]", id);
      });
      console.log(formData);
      await translatorStore.createTranslatorTeam(formData);
      console.log("Team added");
      toast.success("Translator team was successfully created.");
      setTranslatorTeam({
        name: "",
        avatar: null,
        otherUsers: [],
      });
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      toast.error("Something went wrong while creating the team.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTranslatorTeam((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Layout>
      <div className={styles.page}>
        <h1 className={styles.title}>Create Team</h1>

        <div className={styles.card}>
          <div className={styles.avatarSection}>
            {avatarPreview ? (
              <img
                className={styles.avatarPreview}
                src={avatarPreview}
                alt="avatar"
              />
            ) : (
              <div className={styles.avatarPlaceholder}>👥</div>
            )}
            <label className={styles.avatarLabel}>
              Upload avatar
              <input
                className={styles.hiddenInput}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
              />
            </label>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Team name</label>
            <input
              className={styles.input}
              name="name"
              type="text"
              placeholder="Enter team name..."
              value={translatorTeam.name}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Members</label>
            <Select
              options={usersOptions}
              isMulti
              styles={selectStyles}
              placeholder="Add members..."
              onChange={(selected) =>
                setTranslatorTeam((prev) => ({
                  ...prev,
                  otherUsers: selected.map((s) => s.value),
                }))
              }
            />
          </div>

          <button
            className={styles.submitBtn}
            onClick={handleAddTranslatorTeam}
          >
            Create Team
          </button>
        </div>
      </div>
    </Layout>
  );
}

const ObservedCreateTeamPage = observer(CreateTeamPage);
export default ObservedCreateTeamPage;
