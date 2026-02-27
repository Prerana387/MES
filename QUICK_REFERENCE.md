# Quick Reference - MES Dashboard

## 🔗 API Configuration

**Current API Endpoint:**
```javascript
http://10.4.1.173:3000/api/machines/
```

**To Change API:**
Edit `src/App.jsx` line 8:
```javascript
const API_URL = 'http://YOUR_IP:PORT/api/machines/';
```

## 🎨 Styling Adjustments

### Center Alignment
**File:** `src/App.css`
```css
.content {
  max-width: 1400px;
  margin-right: auto;
}

.dashboard-grid {
  justify-content: center;
}
```

### Image Fit
**File:** `src/components/MachineCard.css`
```css
.machine-image {
  object-fit: contain;  /* or 'cover' for full fill */
  object-position: center;
}

.machine-image-container {
  height: 300px;  /* Adjust as needed */
}
```

### Grid Columns
**File:** `src/App.css`
```css
.dashboard-grid {
  grid-template-columns: repeat(auto-fit, minmax(380px, 450px));
  /* Change 380px-450px to adjust card width */
}
```

## 🎯 Common Customizations

### Change Status Colors
**File:** `src/components/MachineCard.css`
```css
.status-badge.running {
  background: #48bb78;  /* Green */
}

.status-badge.stopped {
  background: #f56565;  /* Red */
}
```

### Adjust Card Size
**File:** `src/components/MachineCard.css`
```css
.machine-image-container {
  height: 300px;  /* Image height */
}
```

**File:** `src/App.css`
```css
.dashboard-grid {
  grid-template-columns: repeat(auto-fit, minmax(380px, 450px));
  /* min: 380px, max: 450px */
}
```

### Change Refresh Button Color
**File:** `src/App.css`
```css
.refresh-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Change colors as needed */
}
```

## 🐛 Troubleshooting

### Images Not Showing
1. Check if API is returning base64 data
2. Verify image format in `MachineCard.jsx`:
```javascript
return `data:image/webp;base64,${base64String}`;
// Change 'webp' to 'jpeg' or 'png' if needed
```

### API Not Connecting
1. Check network connection
2. Verify API URL in `src/App.jsx`
3. Check browser console for CORS errors
4. Ensure API server is running

### Layout Issues
1. Clear browser cache (Ctrl + Shift + R)
2. Check responsive breakpoints in `App.css`
3. Adjust `max-width` in `.content` class

### Cards Too Wide/Narrow
Adjust in `src/App.css`:
```css
.dashboard-grid {
  grid-template-columns: repeat(auto-fit, minmax(MIN, MAX));
  /* Example: minmax(300px, 500px) */
}
```

## 📦 Dependencies

```json
{
  "axios": "^1.x.x",
  "react": "^19.2.0",
  "react-dom": "^19.2.0"
}
```

## 🚀 Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 File Structure

```
src/
├── App.jsx              # Main component with API logic
├── App.css              # Main layout & grid styles
├── components/
│   ├── MachineCard.jsx  # Individual machine card
│   ├── MachineCard.css  # Card styling
│   ├── Navbar.jsx       # Top navigation
│   ├── Navbar.css
│   ├── Sidebar.jsx      # Left sidebar
│   └── Sidebar.css
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🔧 Quick Fixes

### Center Content More
```css
/* src/App.css */
.content {
  max-width: 1200px;  /* Reduce from 1400px */
}
```

### Make Images Bigger
```css
/* src/components/MachineCard.css */
.machine-image-container {
  height: 350px;  /* Increase from 300px */
}
```

### Reduce Card Spacing
```css
/* src/App.css */
.dashboard-grid {
  gap: 1.5rem;  /* Reduce from 2rem */
}
```

### Hide Sidebar on Mobile
```css
/* src/App.css */
@media (max-width: 768px) {
  .content {
    margin-left: 0;  /* Already done */
  }
}
```

## 📊 Data Format

**Expected API Response:**
```json
[
  {
    "machine_id": "MACH-XXXXXXXX",
    "machine_name": "press_machine_X",
    "machine_image": "base64_string_here",
    "ingest_path": "/press-XX",
    "status": "RUNNING",
    "current_run": {
      "start_time": "2026-02-05T11:17:18.925Z",
      "total_count": 3,
      "last_activity_time": "2026-02-05T11:18:01.018Z",
      "end_time": null
    }
  }
]
```

---

**Need Help?** Check the browser console (F12) for error messages.
