import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { getYouTubeThumbnail, getYouTubeWatchUrl } from '../utils/youtubeUtils';

const TrackItem = ({ track, onRemove, onUpdate }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: track.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleTransitionChange = (e) => {
    const value = parseFloat(e.target.value);
    onUpdate(track.id, { transitionDuration: isNaN(value) ? 0 : value });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-lg shadow-md p-4 mb-3 border-2 ${
        isDragging ? 'border-blue-400' : 'border-gray-200'
      } hover:border-blue-300 transition-colors`}
    >
      <div className="flex items-start gap-4">
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing mt-2 text-gray-400 hover:text-gray-600"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 8h16M4 16h16"
            />
          </svg>
        </div>

        {/* Thumbnail */}
        <div className="flex-shrink-0">
          <img
            src={getYouTubeThumbnail(track.videoId)}
            alt="Video thumbnail"
            className="w-32 h-20 object-cover rounded"
          />
        </div>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <input
                type="text"
                value={track.title || ''}
                onChange={(e) => onUpdate(track.id, { title: e.target.value })}
                placeholder="Track title (optional)"
                className="w-full text-lg font-semibold text-gray-800 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none px-1 -mx-1"
              />
              <a
                href={getYouTubeWatchUrl(track.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 mt-1"
              >
                Watch on YouTube
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <button
              onClick={() => onRemove(track.id)}
              className="text-red-500 hover:text-red-700 p-1"
              title="Remove track"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Transition Duration */}
          <div className="mt-3 flex items-center gap-2">
            <label className="text-sm text-gray-600">Transition:</label>
            <input
              type="number"
              value={track.transitionDuration || 0}
              onChange={handleTransitionChange}
              min="0"
              max="30"
              step="0.5"
              className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-600">seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackItem;
