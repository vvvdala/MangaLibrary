import { observer } from "mobx-react-lite";
import styles from "./ProfileInformation.module.css";


function ProfileInformation({ store }) {
  return (
    <div className={styles.profileInformation}>
      <img src={store.user.avatar} alt={store.user.name} />
      <h2>{store.user.name}</h2>
    </div>
  );
}

const ObservedProfileInformation = observer(ProfileInformation);
export default ObservedProfileInformation;
