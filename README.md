# 3D Product Showcase with Auto-play

A stunning, interactive 3D product carousel built with vanilla HTML, CSS, and JavaScript featuring smooth transitions, auto-play functionality, and responsive design.

## 🌟 Features

### Core Functionality
- **3D Transitions**: Smooth 3D transforms with rotate, scale, and skew effects
- **Auto-play**: Configurable auto-play with pause/resume functionality
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Product Showcase**: Professional presentation with product info, pricing, and descriptions

### Interactive Controls
- **Navigation**: Click arrow buttons, use keyboard arrows, or click indicators
- **Auto-play Controls**: Play/pause button with speed adjustment slider
- **Touch Support**: Swipe gestures for mobile navigation
- **Keyboard Shortcuts**:
  - `←/→` Arrow keys: Navigate between products
  - `Spacebar`: Play/pause auto-play
  - `Home/End`: Go to first/last product

### Advanced Features
- **Pause on Hover**: Auto-play pauses when hovering over the carousel
- **Multiple Transition Effects**: Rotating, scaling, and skewing animations
- **Image Preloading**: Smooth transitions with preloaded images
- **Accessibility**: Full keyboard navigation and ARIA labels
- **Visual Feedback**: Smooth animations and hover effects throughout

## 🚀 Getting Started

### Prerequisites
- Modern web browser with CSS3 3D transforms support
- No additional dependencies required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. The showcase will start automatically with auto-play enabled

### File Structure
```
project/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and 3D animations
├── script.js       # JavaScript functionality and logic
└── README.md       # This documentation file
```

## 🎮 Usage

### Basic Navigation
- **Manual Navigation**: Click the arrow buttons or use keyboard arrow keys
- **Quick Jump**: Click any indicator dot to go directly to that product
- **Auto-play**: Automatically cycles through products (3-second intervals by default)

### Control Panel
- **Play/Pause Button**: Toggle auto-play functionality
- **Speed Slider**: Adjust auto-play speed from 1-5 seconds
- **Product Info**: Real-time display of current product details

### Mobile Experience
- **Touch Navigation**: Swipe left/right to navigate between products
- **Responsive Layout**: Optimized controls and layout for smaller screens
- **Touch-friendly**: Larger touch targets and simplified controls

## 🎨 Customization

### Adding New Products
To add new products to the carousel, edit the `index.html` file and add new `.carousel-item` divs:

```html
<div class="carousel-item" data-index="5">
    <img src="your-image-url.jpg" alt="Product Name">
    <div class="product-info">
        <h3>Product Name</h3>
        <p>Product description</p>
        <span class="price">$XXX</span>
    </div>
</div>
```

Don't forget to add a corresponding indicator:
```html
<button class="indicator" data-index="5" aria-label="Go to product 6"></button>
```

### Customizing Transitions
Modify the transition effects in `styles.css` by editing the animation classes:
- `.rotate-out` / `.rotate-in`
- `.scale-out` / `.scale-in`
- `.skew-out` / `.skew-in`

### Color Scheme
Update CSS variables in `:root` to change the color scheme:
```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --secondary-color: #1e40af;  /* Darker shade */
    --accent-color: #3b82f6;     /* Accent color */
}
```

## 🔧 Configuration Options

### Auto-play Settings
- **Speed Range**: 1000ms to 5000ms (configurable via slider)
- **Pause on Hover**: Enabled by default, configurable in JavaScript
- **Initial State**: Auto-play starts enabled

### Performance
- **Image Preloading**: Automatically preloads all product images
- **Hardware Acceleration**: Uses CSS transforms for smooth animations
- **Memory Efficient**: Cleans up intervals and event listeners

## 🌐 Browser Support

### Supported Browsers
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

### Required Features
- CSS3 3D Transforms
- CSS Transitions
- ES6 Classes
- Touch Events (for mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (Full feature set)
- **Tablet**: 768px-1199px (Adapted layout)
- **Mobile**: <768px (Touch-optimized)

## 🎯 Use Cases

- **E-commerce**: Product showcases and galleries
- **Portfolio**: Creative work presentations
- **Marketing**: Promotional content displays
- **Documentation**: Feature showcases

## 🚀 Performance Tips

1. **Image Optimization**: Use appropriately sized images (400x400px recommended)
2. **Animation Performance**: Hardware acceleration is enabled via CSS transforms
3. **Memory Management**: Auto-play intervals are properly cleaned up
4. **Accessibility**: Keyboard navigation and screen reader support included

## 🔍 Troubleshooting

### Common Issues
- **3D transforms not working**: Ensure browser supports CSS3 3D transforms
- **Auto-play not starting**: Check JavaScript console for errors
- **Images not loading**: Verify image URLs are accessible
- **Mobile gestures not working**: Ensure touch events are supported

### Debug Mode
The carousel instance is globally available as `window.carousel` for testing and debugging in the browser console.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!