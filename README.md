# ✨ Interactive Periodic Table ✨

A beautiful, cute, and modern interactive periodic table website with pastel colors, smooth animations, and comprehensive element information!

## 🎨 Features

### Core Features ✅

1. **Clickable Elements** 🖱️
   - Click any element to open a detailed modal
   - Shows comprehensive information: name, atomic number, symbol, atomic mass, uses, and fun facts

2. **Cute Hover Effects** ✨
   - Smooth bounce and glow animations on hover
   - Elements are color-coded by category with beautiful pastel colors
   - Ripple effect on hover

3. **Category Filtering** 🎯
   - Filter buttons for all major categories:
     - Alkali Metals
     - Alkaline Earth Metals
     - Transition Metals
     - Post-Transition Metals
     - Metalloids
     - Non-metals
     - Halogens
     - Noble Gases
     - Lanthanides
     - Actinides
   - "All" button shows all elements

4. **Real-time Search** 🔍
   - Search by element name, symbol, or atomic number
   - Case-insensitive
   - Instant results as you type
   - Works in combination with category filters

5. **Beautiful Modal/Popup** 💫
   - Large element symbol and emoji
   - Comprehensive element information
   - Smooth slide-up animation
   - Click outside or press ESC to close
   - Scrollable for long content

6. **Dark Mode / Light Mode Toggle** 🌙🌞
   - Toggle between light pastel theme and dark pastel theme
   - Preference persists using localStorage
   - Smooth color transitions

7. **Fun Facts Mode** 🧠
   - Toggle between textbook information and fun, memorable facts
   - Makes learning chemistry enjoyable!

8. **Element Type Legend** 🧩
   - Visual color legend showing all categories
   - Appears at the bottom of the page
   - Helps users understand the color coding

9. **Fully Responsive Design** 📱
   - Desktop: Full periodic table grid layout (18 columns)
   - Tablet: Optimized grid layout
   - Mobile: Responsive grid that adapts to screen size
   - All features work seamlessly on any device

10. **Entrance Animations** 🎀
    - Elements pop in sequentially on page load
    - Smooth, staggered animation
    - Header and controls fade in

## 🎨 Color Palette

### Light Mode (Pastel Theme)
- **Alkali Metals**: `#FFB6D9` (Pink)
- **Alkaline Earth**: `#FFC9E7` (Light Pink)
- **Transition Metals**: `#B4D7FF` (Pastel Blue)
- **Post-Transition**: `#C9D7FF` (Light Blue)
- **Metalloids**: `#FFF1C1` (Soft Yellow)
- **Non-metals**: `#FFD6E8` (Pastel Pink)
- **Halogens**: `#D0F4DE` (Mint Green)
- **Noble Gases**: `#E0BBE4` (Lavender)
- **Lanthanides**: `#FFE4F1` (Light Pink)
- **Actinides**: `#F5E6FF` (Light Purple)

### Dark Mode
- Darker pastel variants of all colors
- Dark background with lighter text
- Maintains visual hierarchy and readability

## 📊 Data

- **118 Elements**: Complete periodic table from Hydrogen (1) to Oganesson (118)
- Each element includes:
  - Name
  - Symbol
  - Atomic Number
  - Atomic Mass
  - Category
  - Real-world uses
  - Fun facts with emojis
  - Group and Period information
  - Cute emoji representation

## 🛠️ Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: 
  - CSS Grid for periodic table layout
  - Flexbox for responsive components
  - CSS Variables for theming
  - Animations and transitions
  - Media queries for responsiveness
- **JavaScript (Vanilla)**: 
  - DOM manipulation
  - Event handling
  - LocalStorage for preferences
  - Real-time search and filtering
- **Google Fonts**: Poppins font family

## 🚀 Getting Started

### Option 1: Direct Opening
Simply open `index.html` in any modern web browser!

### Option 2: Local Server (Recommended)
For the best experience, use a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 🎯 Usage

1. **Browse Elements**: Scroll through the periodic table grid
2. **Hover**: Hover over any element to see the bounce/glow effect
3. **Click**: Click an element to see detailed information
4. **Search**: Type in the search bar to find specific elements
5. **Filter**: Click category buttons to filter by element type
6. **Toggle Dark Mode**: Click the sun/moon button to switch themes
7. **Toggle Fun Facts**: Click the book/brain button to switch between textbook and fun facts
8. **Close Modal**: Click the × button, outside the modal, or press ESC

## 📂 File Structure

```
periodic-table/
├── index.html       # Main HTML structure
├── style.css        # All styling and animations
├── script.js        # Interactive functionality
├── data.js          # Element data (118 elements)
├── .gitignore       # Git ignore file
└── README.md        # This file
```

## ✨ Key Features Breakdown

### Animations
- **Pop-in animation**: Elements appear sequentially on load
- **Hover effects**: Scale, translate, and shadow effects
- **Ripple effect**: Circular ripple on hover
- **Modal animation**: Smooth slide-up from bottom
- **Transition effects**: Smooth color changes for dark mode

### Accessibility
- ARIA labels on interactive elements
- Keyboard support (ESC to close modal)
- Semantic HTML structure
- Clear visual hierarchy
- High contrast in both themes

### Performance
- Efficient DOM manipulation
- Optimized animations using CSS transforms
- LocalStorage for quick preference loading
- No external dependencies (except Google Fonts)

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `:root` and `body.dark-mode` in `style.css`:

```css
:root {
    --alkali-metal: #FFB6D9;
    --transition-metal: #B4D7FF;
    /* ... etc */
}
```

### Adding More Element Data
Edit `data.js` and add properties to element objects:

```javascript
{
    name: "Element Name",
    symbol: "Sy",
    atomicNumber: X,
    atomicMass: "X.XXX",
    category: "Category Name",
    uses: "Uses description",
    funFact: "Fun fact with emoji! 🎉",
    group: X,
    period: X,
    emoji: "🔬"
}
```

## 🐛 Known Features

- All features are working as intended!
- Fully responsive across all devices
- No console errors
- Smooth performance

## 📝 Future Enhancement Ideas

- Sound effects on element click
- Element comparison feature
- Quiz mode
- "Element of the Day" feature
- Electron configuration display
- Detailed history for each element
- Share element information
- Print-friendly view

## 👨‍💻 Development

No build process required! This is a pure HTML/CSS/JavaScript project.

### Local Development
1. Clone or download the repository
2. Open in your favorite code editor
3. Use a local server to test (see Getting Started)
4. Make changes and refresh browser

## 📄 License

MIT License - feel free to use this project for learning or personal use!

## 🙏 Acknowledgments

- Element data sourced from reputable chemistry resources
- Inspired by the beauty of chemistry and the periodic table
- Created with love and lots of pastel colors! 💖

## 🌟 Star This Project

If you found this helpful or just think it's cute, give it a star! ⭐

---

Made with ✨ and 🧪 by passionate developers who love chemistry and cute designs!
