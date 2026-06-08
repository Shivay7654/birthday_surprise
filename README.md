# 💖 Birthday Surprise Website

A romantic, interactive birthday surprise website — dark theme with glowing particles, cinematic transitions, and a beautiful animated experience.

---

## 🚀 How to Run Locally

### Option 1: Just Open the File
Simply **double-click** `index.html` in your browser. That's it!

### Option 2: Using a Local Server (Recommended for music)
If the background music doesn't play, use a local server:

```bash
# If you have Python installed:
python -m http.server 8000

# If you have Node.js installed:
npx -y serve .

# Then open: http://localhost:8000
```

---

## ✏️ How to Customize

### 1. Change the Name
Open `script.js` and edit the `CONFIG` object at the top:

```js
const CONFIG = {
  name: "Her Name",        // ← Change this to your loved one's name
  unlockDate: "15-06-2000", // ← Change to the special date (DD-MM-YYYY)
  loadingDuration: 3500,    // ← Loading screen time (in milliseconds)
};
```

### 2. Add Your Photos
1. Create a `photos/` folder inside the `birthday/` directory
2. Add your photos (e.g., `photo1.jpg`, `photo2.jpg`, etc.)
3. Open `index.html` and find the photo section (search for `polaroid-img`)
4. Update each `<img>` tag's `src` attribute:

```html
<img src="photos/photo1.jpg" alt="Our memory" ... />
```

### 3. Edit the Love Message
In `index.html`, find the section with `id="love-message"` and edit the text inside `<p class="message-text">`.

### 4. Edit Timeline Memories
In `index.html`, find the section with `id="timeline"` and update each `.timeline-title` and `.timeline-desc`.

### 5. Add Background Music
1. Place an MP3 file in the birthday folder (e.g., `music.mp3`)
2. The `<audio>` tag at the bottom of `index.html` already points to `music.mp3`
3. If your file has a different name, update the `src`:

```html
<audio id="bg-music" loop preload="auto">
  <source src="your-song.mp3" type="audio/mpeg" />
</audio>
```

### 6. Change Colors
Open `style.css` and modify the CSS custom properties at the top:

```css
:root {
  --color-pink: #ff6b9d;      /* Main pink accent */
  --color-gold: #f5c842;      /* Gold highlight */
  --color-rose: #e84393;      /* Rose accent */
  --color-bg: #0a0a12;        /* Background color */
}
```

---

## 🌐 How to Host Online (Free)

### Option 1: GitHub Pages (Easiest)
1. Create a GitHub account at [github.com](https://github.com)
2. Create a new repository (e.g., `birthday-surprise`)
3. Upload all files (`index.html`, `style.css`, `script.js`, photos, music)
4. Go to **Settings → Pages → Source → Deploy from a branch → main → / (root)**
5. Your site will be live at: `https://yourusername.github.io/birthday-surprise`

### Option 2: Netlify (Drag & Drop)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop the entire `birthday` folder onto the Netlify dashboard
3. Your site will be live instantly with a free URL!

### Option 3: Vercel
1. Go to [vercel.com](https://vercel.com) and sign up
2. Import your GitHub repo or upload files
3. Deploy with one click

### Option 4: Tiiny.host (Simplest)
1. Go to [tiiny.host](https://tiiny.host)
2. Zip your `birthday` folder
3. Upload the zip file
4. Get a shareable link instantly!

---

## 📁 Project Structure

```
birthday/
├── index.html     ← Main HTML page
├── style.css      ← All styles and animations
├── script.js      ← All interactivity and effects
├── music.mp3      ← (Add your own background music)
├── photos/        ← (Create this folder for your photos)
│   ├── photo1.jpg
│   ├── photo2.jpg
│   ├── photo3.jpg
│   └── photo4.jpg
└── README.md      ← This file
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 Unlock Screen | Date-based password protection |
| 🎬 Cinematic Loading | Beautiful loading animation |
| 🌟 Particle Background | Floating stars and hearts |
| 📷 Photo Gallery | Polaroid-style photo cards |
| 💌 Love Message | Heartfelt message with elegant typography |
| 📅 Memory Timeline | Interactive timeline of memories |
| 🎂 Birthday Cake | Animated cake with blowable candles |
| 🎊 Confetti & Fireworks | Celebration effects |
| 💕 Heart Cursor | Heart trail following your cursor |
| 🎵 Background Music | Play/pause romantic music |
| 📱 Responsive | Works on mobile and desktop |

---

Made with ❤️ for someone special.
"# birthday_surprise" 
