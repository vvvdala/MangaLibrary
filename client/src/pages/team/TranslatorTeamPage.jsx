import { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";
import Select from "react-select";
import styles from "./TranslatorTeamPage.module.css";
import selectStyles from "../../styles/singleSelectStyles";
import Layout from "../../components/layout/Layout";
import Spinner from "../../components/ui/Spinner";

function TranslatorTeamPage() {
  const { translatorStore, store } = useContext(Context);
  const { teamId } = useParams();
  const [editingUserId, setEditingUserId] = useState(null);
  const [newRole, setNewRole] = useState("");
  const [activeAddUser, setActiveAddUser] = useState(false);
  const [addingUser, setAddingUser] = useState(null);
  const [editingTeamActive, setEditingTeamActive] = useState(false);
  const [name, setName] = useState(null);
  const [avatar, setAvatar] = useState(null);

  const rolesOptions = store.roles.map((role) => ({
    value: role,
    label: role,
  }));
  const usersOptions = store.users
    .filter(
      (u) =>
        u.id !== store.user.id &&
        !translatorStore.selectedTeam.users?.some(
          (member) => member.id === u.id,
        ),
    )
    .map((user) => ({
      value: user.id,
      label: user.name,
    }));

  const selectedTeam = translatorStore.selectedTeam;
  const userRole = translatorStore.userRole;

  useEffect(() => {
    translatorStore.fetchTeamTranslatorDetails(teamId);
    translatorStore.fetchUserRole(teamId);
    store.fetchRoles();
    store.getUsers();
  }, [teamId]);

  useEffect(() => {
    if (selectedTeam?.Name) {
      setName(selectedTeam.Name);
    }
  }, [selectedTeam]);

  if (
    translatorStore.isLoading ||
    translatorStore.isUserRoleLoading ||
    store.isRolesLoading ||
    !selectedTeam.Id
  ) {
    return <Spinner />;
  }

  const handleEditMemberRole = async (userId) => {
    await translatorStore.editRoleMember(userId, teamId, newRole);
    setEditingUserId(null);
  };

  const handleRemoveMember = async (userId) => {
    await translatorStore.removeMember(userId, teamId);
  };

  const handleAddUser = async () => {
    await translatorStore.addMemberToTeam(addingUser, teamId);
    setAddingUser(null);
    setActiveAddUser(false);
  };

  const handleEditTeam = async () => {
    const formData = new FormData();
    formData.append("name", name);
    if (avatar) formData.append("avatar", avatar);
    await translatorStore.editTranslatorTeam(formData, teamId);
    setName(translatorStore.selectedTeam.name);
    setAvatar(null);
    setEditingTeamActive(false);
  };

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.teamHeader}>
          {editingTeamActive ? (
            <div className={styles.editTeamForm}>
              <img
                className={styles.teamAvatar}
                src={selectedTeam.Avatar_URL}
                alt=""
              />
              <input
                className={styles.input}
                value={name || ""}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                className={styles.fileInput}
                type="file"
                onChange={(e) => setAvatar(e.target.files[0])}
              />
              <button className={styles.btnPrimary} onClick={handleEditTeam}>
                Save
              </button>
            </div>
          ) : (
            <>
              <img
                className={styles.teamAvatar}
                src={selectedTeam.Avatar_URL}
                alt={selectedTeam.Name}
              />
              <h1 className={styles.teamName}>{selectedTeam.Name}</h1>
            </>
          )}
          {userRole === "Admin" && (
            <div className={styles.teamActions}>
              <button
                className={styles.btnSecondary}
                onClick={() => setEditingTeamActive((p) => !p)}
              >
                Edit team
              </button>
              <button
                className={styles.btnSecondary}
                onClick={() => setActiveAddUser((p) => !p)}
              >
                Add user
              </button>
            </div>
          )}
        </div>

        <div className={styles.section}>
          <p className={styles.sectionTitle}>Members</p>
          <div className={styles.userList}>
            {selectedTeam.users?.map((user) => (
              <div key={user.id} className={styles.userRow}>
                <span className={styles.userName}>{user.name}</span>
                <span className={styles.userRole}>{user.Role}</span>
                {userRole === "Admin" && (
                  <div className={styles.userRowActions}>
                    {editingUserId === user.id ? (
                      <div className={styles.editRoleRow}>
                        <Select
                          options={rolesOptions}
                          styles={selectStyles}
                          onChange={(s) => setNewRole(s.value)}
                        />
                        <button
                          className={styles.btnPrimary}
                          onClick={() => handleEditMemberRole(user.id)}
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button
                        className={styles.btnSecondary}
                        onClick={() => setEditingUserId(user.id)}
                      >
                        Edit
                      </button>
                    )}
                    {store.user.id !== user.id && (
                      <button
                        className={styles.btnDanger}
                        onClick={() => handleRemoveMember(user.id)}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {activeAddUser && (
            <div className={styles.addUserRow}>
              <Select
                options={usersOptions}
                styles={selectStyles}
                onChange={(s) => setAddingUser({ userId: s.value })}
              />
              <button className={styles.btnPrimary} onClick={handleAddUser}>
                Add
              </button>
            </div>
          )}
        </div>

        <hr className={styles.divider} />

        <div className={styles.section}>
          <p className={styles.sectionTitle}>Titles</p>
          <div className={styles.mangaGrid}>
            {selectedTeam.mangas?.map((manga) => (
              <div key={manga.Id} className={styles.mangaCard}>
                <img src={manga.Cover_URL} alt={manga.Name} />
                <h3>{manga.Name}</h3>
              </div>
            ))}
          </div>
        </div>

        <hr className={styles.divider} />
        {selectedTeam.users?.some((u) => u.id === store.user.id) && (
          <button
            className={styles.btnDanger}
            onClick={() => handleRemoveMember(store.user.id)}
          >
            Leave the team
          </button>
        )}
      </div>
    </Layout>
  );
}

const ObservedTranslatorTeamPage = observer(TranslatorTeamPage);
export default ObservedTranslatorTeamPage;
