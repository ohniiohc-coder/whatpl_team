import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PlayerBar from './components/PlayerBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Upload from './pages/Upload';
import TrackDetail from './pages/TrackDetail';
import PlaylistsPage from './pages/PlaylistsPage';
import PlaylistDetail from './pages/PlaylistDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Admin from './pages/Admin';
import MyPage from './pages/MyPage';
import FindId from './pages/FindId';
import ResetPassword from './pages/ResetPassword';
import CreatorDetail from './pages/CreatorDetail';
import SearchResults from './pages/SearchResults';
import Explore from './pages/Explore';
import About from './pages/About';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Support from './pages/Support';
import { getSiteSettings } from './api/siteSettings';
import { applyTheme } from './utils/theme';
import appStyles from './App.module.css';

export default function App() {
  const [logoUrl, setLogoUrl] = useState('');

  useEffect(() => {
    // 앱 시작 시 사이트 설정 로드 → CSS 변수 적용 + 로고 표시
    getSiteSettings()
      .then(settings => {
        if (settings?.theme) applyTheme(settings.theme);
        setLogoUrl(settings?.logoUrl || '');
      })
      .catch(() => {});

    // 관리자가 설정 변경 시 실시간 반영
    function onSettingsChanged(e) {
      if (e.detail?.theme) applyTheme(e.detail.theme);
      if (e.detail?.logoUrl !== undefined) setLogoUrl(e.detail.logoUrl);
    }
    window.addEventListener('site-settings-changed', onSettingsChanged);
    return () => window.removeEventListener('site-settings-changed', onSettingsChanged);
  }, []);

  return (
    <>
      <Navbar logoUrl={logoUrl} />
      <div className={appStyles.centerBackdrop} aria-hidden="true" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/tracks/:id" element={<TrackDetail />} />
        <Route path="/playlists" element={<PlaylistsPage />} />
        <Route path="/playlists/:id" element={<PlaylistDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/find-id" element={<FindId />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/creators/:creatorId" element={<CreatorDetail />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/support" element={<Support />} />
      </Routes>
      <Footer />
      <PlayerBar />
    </>
  );
}
