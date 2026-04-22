import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import { useContext, useEffect } from "react";
import toast from "react-hot-toast";

function NotificationsListener() {
  const { notificationStore } = useContext(Context);

  useEffect(() => {
    notificationStore.notifications.forEach((n) => {
      if (!n.read) {
        toast.success(n.message);
        notificationStore.markAsRead(n.id);
      }
    });
  }, [notificationStore]);

  return null;
}

const ObservedNotificationListener = observer(NotificationsListener);
export default ObservedNotificationListener;
