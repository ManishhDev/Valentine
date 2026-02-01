# 💘 Valentine's Day Proposal Webpage

A clean, interactive, and lag-free Valentine's Day proposal webpage built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

- **Interactive YES Button**: Smooth hover effects with glow and scale animations
- **Playful NO Button**: Evades cursor on hover, creating a fun and playful experience
- **Success Animation**: Beautiful floating hearts animation when YES is clicked
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Performance Optimized**: GPU-accelerated animations with zero lag
- **Accessible**: ARIA labels and keyboard navigation support

## 🚀 Live Demo

[View Live Demo](https://yourusername.github.io/valentine-proposal/)

## 📸 Preview

![Valentine Proposal Preview](preview.png)

## 🛠️ Technologies Used

- HTML5
- CSS3 (Flexbox, CSS Animations, Transforms)
- Vanilla JavaScript (ES6+)

## 📋 Project Structure

```
valentine-proposal/
│
├── index.html          # Main HTML structure
├── style.css           # Styles and animations
├── script.js           # Interactive functionality
├── README.md           # Project documentation
└── LICENSE             # MIT License
```

## 💻 Installation & Usage

### Option 1: Direct Download

1. Download or clone this repository:
   ```bash
   git clone https://github.com/yourusername/valentine-proposal.git
   ```

2. Open `index.html` in your web browser

### Option 2: GitHub Pages (Recommended)

1. Fork this repository
2. Go to Settings → Pages
3. Select `main` branch as source
4. Your site will be published at `https://yourusername.github.io/valentine-proposal/`

## 🎨 Customization

### Change Colors

Edit the CSS variables in `style.css`:

```css
/* Background gradient */
background: linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%);

/* YES button gradient */
background: linear-gradient(135deg, #ff6b9d 0%, #d63384 100%);
```

### Modify Question Text

Edit the heading in `index.html`:

```html
<h1 class="question">Will you be my Valentine? 💘</h1>
```

### Adjust Animation Settings

Modify the configuration object in `script.js`:

```javascript
const CONFIG = {
    maxHearts: 30,              // Maximum hearts on screen
    heartCreationInterval: 150,  // ms between hearts
    evasionDistance: 150,        // NO button movement distance
};
```

## 🎯 Key Technical Features

### Performance Optimizations

- **GPU Acceleration**: Uses CSS `transform` and `will-change` properties
- **Debounced Animations**: RequestAnimationFrame for smooth rendering
- **Efficient DOM Manipulation**: Minimized reflows and repaints
- **Capped Animations**: Maximum heart count prevents memory leaks

### UX Considerations

- **No Layout Shift**: Buttons scale without affecting layout
- **Safe Movement**: NO button never overlaps YES button
- **Bounded Evasion**: Movement stays within visible container
- **Touch Support**: Works on mobile devices

### Accessibility

- **ARIA Labels**: Screen reader announcements
- **Keyboard Navigation**: Tab and Enter support
- **Focus Indicators**: Clear visual focus states
- **Color Contrast**: WCAG AA compliant

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the classic "Will you be my Valentine?" meme
- Built with love and attention to performance
- Design inspired by modern Material Design principles

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/valentine-proposal](https://github.com/yourusername/valentine-proposal)

---

Made with 💖 by [Your Name]

**Happy Valentine's Day!** 🌹
