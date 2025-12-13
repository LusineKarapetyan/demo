# 🎵 BreathFlow Playlist Creator - Quick Start

## 🚀 Run the App

```bash
cd breathflow-app
npm install
npm run dev
```

Then open your browser to `http://localhost:5173`

## 📁 Project Structure

```
breathflow-app/
├── src/
│   ├── components/
│   │   ├── PlaylistEditor.jsx    # Main app with state & export/import
│   │   ├── SectionBlock.jsx      # Section with track management
│   │   └── TrackItem.jsx         # Draggable track component
│   ├── utils/
│   │   └── youtubeUtils.js       # YouTube URL parsing
│   ├── App.jsx                   # App entry point
│   └── index.css                 # TailwindCSS styles
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── vite.config.js                # Vite configuration
└── package.json                  # Dependencies
```

## ✨ Key Features Implemented

✅ **Drag & Drop**: Reorder tracks within sections using @dnd-kit  
✅ **Section Management**: Add, remove, and rename sections  
✅ **Track Management**: Add YouTube links, set transitions, add titles  
✅ **Export/Import**: Save and load playlists as JSON  
✅ **Responsive UI**: Beautiful gradient design with TailwindCSS  
✅ **YouTube Integration**: Thumbnail previews and link validation  

## 🎯 How to Use

1. **Add Section** → Click "Add Section" button
2. **Name Section** → Click section name to edit (e.g., "Warm-up")
3. **Add Track** → Paste YouTube URL and click "Add Track"
4. **Customize** → Drag to reorder, set transition times, add titles
5. **Export** → Click "Export JSON" to save your playlist

## 🔗 Supported YouTube URLs

- `youtube.com/watch?v=VIDEO_ID`
- `youtu.be/VIDEO_ID`
- `youtube.com/embed/VIDEO_ID`

## 📦 Tech Stack

- React 18 + Vite 7
- TailwindCSS 4
- @dnd-kit (drag and drop)

## 🛠️ Build for Production

```bash
npm run build
```

Output will be in `dist/` folder.

---

**Enjoy creating your breathwork playlists!** 🧘‍♀️
