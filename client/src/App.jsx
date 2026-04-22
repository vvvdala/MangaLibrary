import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ObservervedMainPage from "./components/MainPage";
import GoogleCallback from "./pages/auth/GoogleCallback";
import ObservedTitlePage from "./pages/manga/TitlePage";
import { useContext, useEffect } from "react";
import { Context } from "./main";
import ObservedProfilePage from "./pages/profile/ProfilePage";
import ObservedTranslatorTeamPage from "./pages/team/TranslatorTeamPage";
import ObservedTranslatorTeamsPage from "./pages/team/TranslatorTeamsPage";
import ObservedCreateTeamPage from "./pages/team/CreateTeamPage";
import ObservedFormMangaPage from "./pages/manga/FormMangaPage";
import ObservedNotificationListener from "./components/ui/NotificationsListener";
import ObservedCreateChapter from "./pages/manga/CreateChapter";
import ObservedAdminPanel from "./components/admin/AdminPanel";
import ChapterView from "./pages/manga/ChapterView";
import ObservedLoginForm from "./pages/auth/LoginForm";
import "./styles/global.css";


function App() {
  const { store } = useContext(Context);

  useEffect(() => {
    store.checkAuth();
  }, [store]);

  return (
    <>
      <Toaster position="top-right" />
      <ObservedNotificationListener />
      <Routes>
        <Route path="/" element={<ObservervedMainPage />} />
        <Route path="/manga/:id" element={<ObservedTitlePage />} />
        <Route path="/profile" element={<ObservedProfilePage />} />
        <Route path="/manga/create" element={<ObservedFormMangaPage />} />
        <Route path="/manga/edit/:id" element={<ObservedFormMangaPage />} />
        <Route path="/manga/:mangaId/chapters/create" element={<ObservedCreateChapter />} />
        <Route path="/chapters/:id" element={<ChapterView />} />
        <Route path="/admin-panel" element={<ObservedAdminPanel />} />
         <Route path="/login" element={<ObservedLoginForm />} />
        <Route
          path="/translator-teams"
          element={<ObservedTranslatorTeamsPage />}
        />
        <Route
          path="/translator-teams/:teamId"
          element={<ObservedTranslatorTeamPage />}
        />
        <Route
          path="/translator-team/create"
          element={<ObservedCreateTeamPage />}
        />
        <Route path="auth/google/callback" element={<GoogleCallback />} />
      </Routes>
    </>
  );
}

export default App;
