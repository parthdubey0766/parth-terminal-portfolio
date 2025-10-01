export const getOutput = async (command) => {
  const cmd = command.toLowerCase().trim()
  switch (cmd) {
    case 'help':
      return `
Available commands:
- about: Learn about Shiva
- skills: View technical skills
- projects: See portfolio projects
- contact: Get contact information
- clear: Clear the terminal
- help: Show this help message
      `
    case 'about':
      return `
Shiva Chaturvedi
Full-Stack Developer & Tech Enthusiast

Passionate about creating innovative web applications and exploring new technologies.
Experienced in modern web development with a focus on user experience and performance.
      `
    case 'skills':
      return `
Technical Skills:
- Frontend: Vue.js, React, HTML5, CSS3, JavaScript
- Backend: Node.js, Express, Python
- Databases: MongoDB, PostgreSQL
- Tools: Git, Docker, Vite
- Other: TypeScript, REST APIs, GraphQL
      `
    case 'projects':
      return `
Portfolio Projects:
1. Interactive Terminal Portfolio (Vue.js)
2. E-commerce Platform (React)
3. Task Management App (Node.js)
4. Data Visualization Dashboard (D3.js)

Check out my GitHub for more details!
      `
    case 'contact':
      return `
Get in touch:
- Email: shiva@example.com
- LinkedIn: linkedin.com/in/shiva
- GitHub: github.com/shiva
- Twitter: @shiva_dev
      `
    case 'clear':
      // Special case handled in component
      return ''
    default:
      return `Command not found: ${command}. Type 'help' for available commands.`
  }
}