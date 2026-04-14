import React from 'react';
import { Layout } from './components/layout/Layout';
import { Sidebar } from './components/layout/Sidebar';
import { PlaylistList } from './components/playlist/PlaylistList';
import { SongForm } from './components/playlist/SongForm';
import { NowPlaying } from './components/player/NowPlaying';
import { PlayerControls } from './components/player/PlayerControls';
import { usePlaylist } from './hooks/usePlaylist';

const App: React.FC = () => {
  const { songs, currentSong, loading, error, addSong, removeSong, selectSong, next, previous, togglePlayPause, isPlaying, refresh } = usePlaylist();

  if (loading && songs.length === 0) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent"></div>
      </div>
    );
  }

  return (
    <Layout
      sidebar={<Sidebar onLoadTestSongs={refresh} />}
      content={
        <div className="flex flex-col">
          <SongForm
            onAdd={addSong}
            playlistSize={songs.length}
            onRefresh={refresh}
          />
          <PlaylistList
            songs={songs}
            currentSong={currentSong}
            onRemove={removeSong}
            onSelectSong={selectSong}
          />
          {error && (
            <div className="fixed top-6 right-6 bg-red-500/90 text-white px-6 py-3 rounded-xl shadow-2xl">
              {error}
            </div>
          )}
        </div>
      }
      player={
        <div className="flex items-center justify-between px-8 h-full">
          <div className="w-1/3">
            <NowPlaying song={currentSong} isPlaying={isPlaying} />
          </div>
          <div className="w-1/3 flex justify-center">
            <PlayerControls
              onNext={next}
              onPrevious={previous}
              onPlayPause={togglePlayPause}
              isPlaying={isPlaying}
              currentSong={currentSong}
            />
          </div>
          <div className="w-1/3" />
        </div>
      }
    />
  );
};

export default App;