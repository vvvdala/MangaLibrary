// main.jsx
import { StrictMode, createContext } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Store from "./store/store.js";
import MangaStore from "./store/mangaStore.js";
import TranslatorStore from "./store/translatorTeamStore.js";
import NotificationStore from "./store/notificationStore.js";
import ChapterStore from "./store/chapterStore.js";
import CommentStore from "./store/commentStore.js";

const store = new Store();
const mangaStore = new MangaStore();
const translatorStore = new TranslatorStore();
const notificationStore = new NotificationStore();
const chapterStore = new ChapterStore();
const commentStore = new CommentStore();
export const Context = createContext({
  store,
  mangaStore,
  translatorStore,
  notificationStore,
  chapterStore,
  commentStore,
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Context.Provider
      value={{
        store,
        mangaStore,
        translatorStore,
        notificationStore,
        chapterStore,
        commentStore,
      }}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Context.Provider>
  </StrictMode>,
);
