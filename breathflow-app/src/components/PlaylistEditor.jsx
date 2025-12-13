import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import SectionBlock from './SectionBlock';

const PlaylistEditor = () => {
  const [sections, setSections] = useState([
    {
      id: 'section-1',
      name: 'Warm-up',
      tracks: [],
    },
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Add new section
  const handleAddSection = () => {
    const newSection = {
      id: `section-${Date.now()}`,
      name: `Section ${sections.length + 1}`,
      tracks: [],
    };
    setSections([...sections, newSection]);
  };

  // Remove section
  const handleRemoveSection = (sectionId) => {
    setSections(sections.filter(s => s.id !== sectionId));
  };

  // Update section
  const handleUpdateSection = (sectionId, updates) => {
    setSections(sections.map(section =>
      section.id === sectionId
        ? { ...section, ...updates }
        : section
    ));
  };

  // Add track to section
  const handleAddTrack = (sectionId, track) => {
    setSections(sections.map(section =>
      section.id === sectionId
        ? { ...section, tracks: [...section.tracks, track] }
        : section
    ));
  };

  // Remove track
  const handleRemoveTrack = (trackId) => {
    setSections(sections.map(section => ({
      ...section,
      tracks: section.tracks.filter(t => t.id !== trackId),
    })));
  };

  // Update track
  const handleUpdateTrack = (trackId, updates) => {
    setSections(sections.map(section => ({
      ...section,
      tracks: section.tracks.map(track =>
        track.id === trackId ? { ...track, ...updates } : track
      ),
    })));
  };

  // Export playlist as JSON
  const handleExportJSON = () => {
    const playlistData = {
      name: 'BreathFlow Playlist',
      createdAt: new Date().toISOString(),
      sections: sections.map(section => ({
        name: section.name,
        tracks: section.tracks.map(track => ({
          title: track.title,
          videoId: track.videoId,
          transitionDuration: track.transitionDuration,
        })),
      })),
    };

    const dataStr = JSON.stringify(playlistData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `breathflow-playlist-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Import playlist from JSON
  const handleImportJSON = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.sections && Array.isArray(data.sections)) {
          const importedSections = data.sections.map((section, index) => ({
            id: `section-${Date.now()}-${index}`,
            name: section.name || `Section ${index + 1}`,
            tracks: section.tracks.map((track, trackIndex) => ({
              id: `track-${Date.now()}-${index}-${trackIndex}`,
              videoId: track.videoId,
              title: track.title || '',
              transitionDuration: track.transitionDuration || 0,
            })),
          }));
          setSections(importedSections);
        }
      } catch {
        alert('Error importing playlist: Invalid JSON format');
      }
    };
    reader.readAsText(file);
  };

  // Handle drag end
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    // Find which section contains the tracks
    for (const section of sections) {
      const activeIndex = section.tracks.findIndex(t => t.id === active.id);
      const overIndex = section.tracks.findIndex(t => t.id === over.id);

      if (activeIndex !== -1 && overIndex !== -1) {
        // Reorder tracks within the same section
        setSections(sections.map(s =>
          s.id === section.id
            ? {
                ...s,
                tracks: arrayMove(s.tracks, activeIndex, overIndex),
              }
            : s
        ));
        break;
      }
    }
  };

  // Calculate total tracks
  const totalTracks = sections.reduce((sum, section) => sum + section.tracks.length, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              🎵 BreathFlow Playlist Creator
            </h1>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleAddSection}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Section
              </button>
              <label className="px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all font-medium shadow-md hover:shadow-lg cursor-pointer flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Import
                <input
                  type="file"
                  accept="application/json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </label>
              <button
                onClick={handleExportJSON}
                disabled={totalTracks === 0}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export JSON
              </button>
            </div>
          </div>
          {totalTracks > 0 && (
            <div className="mt-4 text-sm text-gray-600">
              Total: <span className="font-semibold text-blue-600">{totalTracks}</span> track{totalTracks !== 1 ? 's' : ''} across <span className="font-semibold text-purple-600">{sections.length}</span> section{sections.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {sections.length > 0 ? (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <div className="space-y-6">
              {sections.map((section) => (
                <SectionBlock
                  key={section.id}
                  section={section}
                  onUpdateSection={handleUpdateSection}
                  onRemoveSection={handleRemoveSection}
                  onAddTrack={handleAddTrack}
                  onRemoveTrack={handleRemoveTrack}
                  onUpdateTrack={handleUpdateTrack}
                />
              ))}
            </div>
          </DndContext>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-xl shadow-lg p-12 max-w-md mx-auto">
              <svg className="w-20 h-20 mx-auto mb-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Start Creating!</h2>
              <p className="text-gray-600 mb-6">Add your first section to begin building your breathwork playlist.</p>
              <button
                onClick={handleAddSection}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium shadow-md hover:shadow-lg"
              >
                Create First Section
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center text-gray-500 text-sm">
        <p>🧘‍♀️ Create mindful playlists for your breathwork sessions</p>
      </footer>
    </div>
  );
};

export default PlaylistEditor;
