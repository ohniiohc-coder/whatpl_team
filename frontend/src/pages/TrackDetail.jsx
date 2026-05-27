import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTrack, deleteTrack } from '../api/tracks';
import { usePlayer } from '../hooks/usePlayer';
import { useAuth } from '../context/AuthContext';
import EditTrackModal from '../components/EditTrackModal';
import AddToPlaylistModal from '../components/AddToPlaylistModal';
import styles from './TrackDetail.module.css';

const DEFAULT_COVER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%231a1a2e'/%3E%3Ccircle cx='200' cy='200' r='80' stroke='%237c5cfc' stroke-width='4' fill='none'/%3E%3Ccircle cx='200' cy='200' r='24' fill='%237c5cfc'/%3E%3C/svg%3E";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

function formatPlays(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

export default function TrackDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playToDefault, removeTrackById } = usePlayer();
  const { user } = useAuth();

  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate('/'));

  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [addToPlOpen, setAddToPlOpen] = useState(false);

  useEffect(() => {
    getTrack(id)
      .then(setTrack)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  const handlePlay = () => {
    if (!track) return;
    if (!user) {
      navigate('/login', { state: { message: '음악을 재생하려면 로그인이 필요합니다.' } });
      return;
    }
    playToDefault(track);
  };

  const handleDelete = async () => {
    if (!confirm(`"${track.title}"을(를) 삭제하시겠습니까?`)) return;
    try {
      await deleteTrack(track.id);
      removeTrackById(track.id);
      goBack();
    } catch {
      alert('삭제에 실패했습니다.');
    }
  };

  if (loading) {
    return (
      <div className={styles.centered}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (notFound || !track) {
    return (
      <div className={styles.centered}>
        <p className={styles.notFoundText}>트랙을 찾을 수 없습니다.</p>
        <button className={styles.backLink} onClick={goBack}>← 돌아가기</button>
      </div>
    );
  }

  const cover = track.coverUrl || DEFAULT_COVER;

  return (
    <>
    {addToPlOpen && track && (
      <AddToPlaylistModal track={track} onClose={() => setAddToPlOpen(false)} />
    )}
    {editOpen && (
      <EditTrackModal
        track={track}
        onClose={() => setEditOpen(false)}
        onSaved={(updated) => setTrack(updated)}
      />
    )}
    <main className={styles.page}>
      {/* 배경 블러 */}
      <div className={styles.heroBg} style={{ backgroundImage: `url(${cover})` }} />
      <div className={styles.heroBgOverlay} />

      <div className={styles.inner}>
        {/* 뒤로가기 */}
        <button className={styles.backBtn} onClick={goBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
          뒤로
        </button>

        {/* 히어로 섹션 */}
        <section className={styles.hero}>
          <div className={styles.coverWrapper}>
            <img
              src={cover}
              alt={track.title}
              className={styles.cover}
              onError={e => { e.currentTarget.src = DEFAULT_COVER; }}
            />
          </div>

          <div className={styles.info}>
            <div className={styles.topMeta}>
              <span className={styles.typeLabel}>트랙</span>
              {track.genre && <span className={styles.genreBadge}>{track.genre}</span>}
            </div>

            <h1 className={styles.title}>{track.title}</h1>
            <p className={styles.artist}>{track.artist}</p>

            <div className={styles.statsRow}>
              <span className={styles.stat}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                </svg>
                재생 {formatPlays(track.plays)}회
              </span>
              <span className={styles.statDot}>·</span>
              <span className={styles.stat}>{formatDate(track.createdAt)}</span>
            </div>

            {/* 액션 버튼 */}
            <div className={styles.actions}>
              <button className={styles.playBtn} onClick={handlePlay}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                재생
              </button>

              <button className={styles.iconBtn} title="플레이리스트에 추가" onClick={() => setAddToPlOpen(true)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 10H3v2h11v-2zm0-4H3v2h11V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM3 16h7v-2H3v2z"/>
                </svg>
              </button>

              <button className={styles.iconBtn} title="좋아요">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </button>

{(user?.id === track.uploadedByUserId || user?.role === 'admin') && (
                <>
                  <button className={styles.iconBtn} title="수정" onClick={() => setEditOpen(true)}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                  </button>
                  <button className={styles.deleteBtn} title="삭제" onClick={handleDelete}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                  </button>
                </>
              )}

            </div>
          </div>
        </section>

        {/* 설명 */}
        {track.description && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>설명</h2>
            <p className={styles.description}>{track.description}</p>
          </section>
        )}

        {/* 트랙 정보 테이블 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>트랙 정보</h2>
          <div className={styles.metaTable}>
            <div className={styles.metaRow}>
              <span className={styles.metaKey}>크리에이터</span>
              <span className={styles.metaVal}>{track.artist}</span>
            </div>
            {track.genre && (
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>장르</span>
                <span className={styles.metaVal}>{track.genre}</span>
              </div>
            )}
            <div className={styles.metaRow}>
              <span className={styles.metaKey}>업로드</span>
              <span className={styles.metaVal}>{formatDate(track.createdAt)}</span>
            </div>
            <div className={styles.metaRow}>
              <span className={styles.metaKey}>총 재생</span>
              <span className={styles.metaVal}>{formatPlays(track.plays)}회</span>
            </div>
          </div>
        </section>
      </div>
    </main>
    </>
  );
}
