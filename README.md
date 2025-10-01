# Parth's Interactive Terminal Portfolio

A modern, interactive terminal-style portfolio built with Vue.js 3, featuring 3D orbital animations and a command-line interface.

## Features

- **Interactive Terminal Interface**: Navigate through portfolio sections using familiar command-line commands
- **3D Orbital Animations**: Eye-catching background animations with rotating orbital elements
- **Responsive Design**: Optimized for desktop and mobile devices
- **Vanilla CSS**: Custom styling without external CSS frameworks
- **Vue.js 3**: Built with the latest Vue.js framework using Composition API
- **Vite**: Fast development and build tooling

## Tech Stack

- **Frontend Framework**: Vue.js 3
- **Build Tool**: Vite
- **Styling**: Vanilla CSS
- **Font**: JetBrains Mono
- **Deployment**: Ready for static hosting

## Available Commands

- `help` - Show available commands
- `about` - Learn about Parth
- `skills` - View technical skills
- `projects` - See portfolio projects
- `contact` - Get contact information
- `clear` - Clear the terminal

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/parthdubey0766/parth-terminal-portfolio.git
   cd parth-terminal-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Header.vue          # Terminal header with ASCII art
│   ├── Terminal.vue        # Main terminal container
│   ├── CommandArea.vue     # Command input and history
│   └── Loader.vue          # Loading screen
├── utils/
│   └── commands.js         # Command logic and responses
├── App.vue                 # Main application component
├── main.js                 # Vue app entry point
└── style.css               # Global styles and 3D animations
```

## Customization

- **Commands**: Edit `src/utils/commands.js` to add new commands or modify responses
- **Styling**: Update `src/style.css` for global styles and animations
- **Components**: Modify Vue components in `src/components/` for UI changes

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Parth
