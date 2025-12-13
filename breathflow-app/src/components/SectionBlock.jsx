import React, { useState } from 'react';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import TrackItem from './TrackItem';
import { extractYouTubeId } from '../utils/youtubeUtils';

const SectionBlock = ({ section, onUpdateSection, onRemoveSection, onUpdateTrack, onRemoveTrack, onAddTrack }) => {
  const [newTrackUrl, setNewTrackUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  const handleAddTrack = () => {
    if (!newTrackUrl.trim()) {
      setUrlError('Please enter a YouTube URL');
      return;
    }

    const videoId = extractYouTubeId(newTrackUrl);
    if (!videoId) {
      setUrlError('Invalid YouTube URL');
      return;
    }

    const newTrack = {
      id: `track-${Date.now()}-${Math.random()}`,
      videoId,
      title: '',
      transitionDuration: 0,
    };

    onAddTrack(section.id, newTrack);
    setNewTrackUrl('');
    setUrlError('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTrack();
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 shadow-lg border border-gray-200">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <input
          type="text"
          value={section.name}
          onChange={(e) => onUpdateSection(section.id, { name: e.target.value })}
          placeholder="Section name"
          className="text-2xl font-bold text-gray-800 bg-transparent border-b-2 border-transparent hover:border-gray-400 focus:border-blue-500 focus:outline-none px-2 -mx-2 flex-1"
        />
        <button
          onClick={() => onRemoveSection(section.id)}
          className="ml-4 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50"
          title="Remove section"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {/* Add Track Input */}
      <div className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTrackUrl}
            onChange={(e) => {
              setNewTrackUrl(e.target.value);
              setUrlError('');
            }}
            onKeyPress={handleKeyPress}
            placeholder="Paste YouTube URL here..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleAddTrack}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            Add Track
          </button>
        </div>
        {urlError && (
          <p className="text-red-500 text-sm mt-2">{urlError}</p>
        )}
      </div>

      {/* Tracks List */}
      {section.tracks.length > 0 ? (
        <SortableContext
          items={section.tracks.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {section.tracks.map((track) => (
              <TrackItem
                key={track.id}
                track={track}
                onRemove={onRemoveTrack}
                onUpdate={onUpdateTrack}
              />
            ))}
          </div>
        </SortableContext>
      ) : (
        <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-300 rounded-lg">
          <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
          <p>No tracks yet. Add a YouTube link above to get started!</p>
        </div>
      )}

      {/* Section Stats */}
      <div className="mt-4 pt-4 border-t border-gray-300 text-sm text-gray-600">
        <span className="font-medium">{section.tracks.length}</span> track{section.tracks.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
};

export default SectionBlock;
