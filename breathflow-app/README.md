# 🎵 BreathFlow Playlist Creator

A beautiful, minimalistic web app for creating organized YouTube playlists for breathwork and meditation sessions. Built with React, TailwindCSS, and drag-and-drop functionality.

![BreathFlow](https://img.shields.io/badge/React-18-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-cyan) ![Vite](https://img.shields.io/badge/Vite-7-purple)

## ✨ Features

- **🎯 Section-Based Organization**: Group tracks into sections (e.g., "Warm-up", "Deep Flow", "Recovery")
- **🔄 Drag & Drop Reordering**: Easily reorder tracks within sections with smooth drag-and-drop
- **🎬 YouTube Integration**: Add YouTube videos by simply pasting links
- **⏱️ Transition Settings**: Set crossfade duration between tracks (0-30 seconds)
- **💾 Import/Export**: Save and load playlists as JSON files
- **📱 Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **🎨 Modern UI**: Clean, gradient-based design with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd breathflow-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📖 How to Use

### Creating Your First Playlist

1. **Add a Section**: Click the "Add Section" button in the header
2. **Name Your Section**: Click on the section name to edit it (e.g., "Warm-up", "Deep Flow")
3. **Add Tracks**: 
   - Paste a YouTube URL in the input field
   - Click "Add Track" or press Enter
   - The track will appear with a thumbnail preview
4. **Customize Tracks**:
   - Add an optional title by clicking on the track name
   - Set transition duration (crossfade time)
   - Drag tracks to reorder them
5. **Add More Sections**: Repeat the process for different phases of your session

### Managing Your Playlist

- **Reorder Tracks**: Click and drag the handle (≡) icon on any track
- **Remove Tracks**: Click the X button on a track
- **Remove Sections**: Click the trash icon on a section header
- **Export Playlist**: Click "Export JSON" to download your playlist
- **Import Playlist**: Click "Import" to load a previously saved playlist

### YouTube URL Formats Supported

The app accepts various YouTube URL formats:
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── PlaylistEditor.jsx    # Main editor with state management
│   ├── SectionBlock.jsx       # Section container with track management
│   └── TrackItem.jsx          # Individual track item with drag support
├── utils/
│   └── youtubeUtils.js        # YouTube URL parsing and validation
├── App.jsx                    # App entry point
└── index.css                  # Global styles with TailwindCSS
```

## 🛠️ Tech Stack

- **React 18**: UI framework
- **Vite 7**: Build tool and dev server
- **TailwindCSS 4**: Utility-first CSS framework
- **@dnd-kit**: Modern drag-and-drop library
  - `@dnd-kit/core`: Core drag-and-drop functionality
  - `@dnd-kit/sortable`: Sortable list support
  - `@dnd-kit/utilities`: Helper utilities

## 🎨 Features in Detail

### Drag & Drop
- Smooth animations during drag operations
- Visual feedback with opacity changes
- Keyboard accessibility support
- Touch-friendly for mobile devices

### State Management
- Simple React state (no external state library needed)
- Real-time updates across components
- Optimistic UI updates

### YouTube Integration
- Automatic video ID extraction
- Thumbnail preview generation
- Direct links to watch videos
- URL validation with helpful error messages

### Export/Import
- JSON format for easy sharing
- Includes all playlist metadata
- Timestamp for tracking versions
- File naming with timestamps

## 🔮 Future Enhancements (Optional)

Potential features for future iterations:
- YouTube IFrame API integration for in-app playback
- Sequential playback with auto-advance
- Playlist templates for common breathwork patterns
- Backend integration for cloud storage
- Sharing playlists via URL
- Collaborative editing
- Audio crossfade implementation
- Guided breathwork timer integration

## 📝 Example Use Cases

1. **Pranayama Session**:
   - Warm-up: Gentle breathing exercises (5-10 min)
   - Main Practice: Advanced techniques (20-30 min)
   - Cool-down: Relaxation and meditation (10 min)

2. **Meditation Journey**:
   - Grounding: Ambient music (5 min)
   - Deep Meditation: Binaural beats (30 min)
   - Integration: Soft soundscapes (10 min)

3. **Yoga Flow**:
   - Opening: Centering music
   - Vinyasa Flow: Upbeat rhythmic tracks
   - Savasana: Calming, restorative sounds

## 🐛 Troubleshooting

**Issue**: YouTube URL not recognized
- **Solution**: Make sure you're using a valid YouTube watch, share, or embed URL

**Issue**: Drag & drop not working
- **Solution**: Make sure to grab the track by the handle (≡) icon

**Issue**: Export button disabled
- **Solution**: Add at least one track to any section before exporting

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

Built with love for the breathwork and meditation community. May your playlists bring peace and transformation! 🧘‍♀️✨

---

**Happy Creating!** 🎵
