# Password Generator

A lightweight and responsive password generator built with **Vite**, **React**, and **Bootstrap**.  
The application allows users to generate secure passwords with customizable options and a clean, modern interface that supports both **light** and **dark** themes.

## Features

- Generate strong and customizable passwords  
- Adjustable password length (1–50 characters)  
- Options to include/exclude:
  - Uppercase letters  
  - Lowercase letters  
  - Numbers  
  - Symbols  
- Copy password to clipboard with one click  
- Clear visual indicator when the password is successfully copied  
- Theme selection:
  - Light mode  
  - Dark mode  
  - System default (auto-adjusts to OS theme)  
- Responsive design for mobile, tablet, and desktop devices  
- Password strength evaluation powered by `zxcvbn`

## Technology Stack

- **React** (Vite + JSX)
- **Bootstrap** for layout and components  
- **CSS Variables** for theme management  
- **zxcvbn** for password strength analysis  
- **JavaScript (ES Modules)**

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/password-generator.git
cd password-generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173/
```

## Build for Production

```bash
npm run build
```

The output will be generated inside the `dist` folder.

## Folder Structure

```
src/
  components/
  hooks/
  utils/
  styles.css
  App.jsx
  main.jsx
```

This structure keeps UI, logic, and utilities cleanly separated for maintainability.

## Customization

All theme-related variables are defined using CSS custom properties.  
You can adjust colors, typography, and other design elements directly from `styles.css`.

## License

This project is open for personal and educational use.  
Feel free to modify and adapt it as needed.
