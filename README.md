# 🚀 Webpack 5 Boilerplate

A modern, production-ready Webpack 5 boilerplate with Tailwind CSS v4, hot module replacement, and optimized build configuration. Perfect for quickly starting new frontend projects with best practices built-in.

## ✨ Features

- ⚡ **Webpack 5** - Latest webpack with optimal configuration
- 🎨 **Tailwind CSS v4** - Latest Tailwind with PostCSS integration
- 🔥 **Hot Module Replacement** - Instant updates during development
- 📦 **Code Splitting** - Automatic vendor and runtime chunk splitting
- 🗜️ **Production Optimization** - Minification, content hashing, and tree shaking
- 🖼️ **Asset Management** - Built-in handling for images, fonts, and other assets
- 🔧 **ES Modules** - Modern JavaScript module system
- 📱 **Responsive Ready** - Mobile-first approach with Tailwind CSS
- 🧹 **Clean Output** - Automatic dist folder cleanup on build
- 🗺️ **Source Maps** - Development and production source map support

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm or yarn package manager

## 🚀 Quick Start

1. **Clone or download this repository**

```bash
git clone <your-repo-url> my-project
cd my-project
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

The development server will automatically open at `http://localhost:8080` with hot module replacement enabled.

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR on port 8080 |
| `npm run build` | Create optimized production build in `dist/` |
| `npm run build:dev` | Create development build without optimization |
| `npm run watch` | Watch for changes and rebuild automatically |
| `npm run clean` | Remove the `dist/` directory |

## 📁 Project Structure

```
webpack-boilerplate/
├── src/
│   ├── index.html          # HTML template
│   ├── index.js            # Application entry point
│   ├── index.css           # Main stylesheet (Tailwind imports)
│   ├── header.js           # Example component
│   └── home.js             # Example component
├── dist/                   # Production build output (generated)
├── webpack.config.js       # Webpack configuration
├── postcss.config.mjs      # PostCSS configuration
├── package.json            # Project dependencies and scripts
└── README.md              # This file
```

## 🎨 Using Tailwind CSS

Tailwind CSS v4 is pre-configured and ready to use. Simply add Tailwind classes to your HTML elements:

```javascript
export function Component() {
  return `
    <div class="container mx-auto px-4">
      <h1 class="text-3xl font-bold text-blue-600">Hello World</h1>
      <p class="text-gray-600 mt-4">Start building amazing things!</p>
    </div>
  `;
}
```

## 🖼️ Adding Assets

### Images

Place images in your `src/` directory and import them:

```javascript
import logo from './assets/logo.png';
```

Supported formats: `.png`, `.jpg`, `.jpeg`, `.gif`, `.svg`, `.webp`

### Fonts

Place fonts in your `src/` directory. They'll automatically be processed and output to `dist/fonts/`:

```css
@font-face {
  font-family: 'CustomFont';
  src: url('./fonts/custom-font.woff2') format('woff2');
}
```

## 🏗️ Building for Production

Run the build command to create an optimized production bundle:

```bash
npm run build
```

This will:
- ✅ Minify JavaScript and CSS
- ✅ Add content hashes to filenames for cache busting
- ✅ Split vendor code into separate chunks
- ✅ Generate source maps
- ✅ Optimize assets and compress output

The production files will be in the `dist/` directory, ready to deploy.

## ⚙️ Configuration

### Webpack

The webpack configuration (`webpack.config.js`) includes:

- **Development mode**: Fast rebuilds with eval-source-map
- **Production mode**: Optimized builds with content hashing
- **Code splitting**: Vendor and runtime chunks separated
- **Asset optimization**: Images and fonts with hash filenames
- **Dev server**: Port 8080 with hot reload and history API fallback

### PostCSS

PostCSS is configured with Tailwind CSS v4 (`postcss.config.mjs`). You can add additional PostCSS plugins as needed.

## 🛠️ Customization

### Change Dev Server Port

Edit `webpack.config.js`:

```javascript
devServer: {
  port: 3000, // Change to your preferred port
  // ...
}
```

### Modify HTML Template

Edit `src/index.html` to customize the HTML structure, add meta tags, or include additional resources.

### Add New JavaScript Files

Create new `.js` files in `src/` and import them in `index.js`:

```javascript
import { MyComponent } from './components/MyComponent.js';
```

### Add CSS Files

Create additional CSS files and import them:

```javascript
import './styles/custom.css';
```

## 🌐 Browser Support

Modern browsers with ES6 support:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📦 Production Deployment

After running `npm run build`, deploy the contents of the `dist/` folder to your hosting provider:

- **Static Hosting**: Netlify, Vercel, GitHub Pages, Surge.sh
- **Cloud Platforms**: AWS S3, Google Cloud Storage, Azure Blob Storage
- **Traditional Hosting**: Any web server (Apache, Nginx, etc.)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Webpack](https://webpack.js.org/) - Module bundler
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [PostCSS](https://postcss.org/) - CSS transformation tool

---

**Happy coding! 🎉**

Start building your next project with this boilerplate and focus on what matters - your application logic!
