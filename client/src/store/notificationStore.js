import { makeAutoObservable } from "mobx";

export default class NotificationStore {
  notifications = [];

  constructor() {
    makeAutoObservable(this);
  }

  addNotifications(message) {
    this.notifications.push({
      id: Date.now(),
      message,
      read: false,
    });
  }

  markAsRead(id) {
    this.notifications = this.notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n,
    );
  }

  clearAll() {
    this.notifications = [];
  }
}
