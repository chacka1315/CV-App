# React CV Application ⚛️
A full responsive Vite + React single-page application that lets users build, edit, and preview a professional CV in real time — developed as the first major React project in The Odin Project curriculum. 
This project demonstrates state management, component architecture, and dynamic form handling using modern React (with functional components and hooks).

## 🎨 Live preview
[Try the application (Voir l'application)](https://yourcvapp.netlify.app/)

## 🚀 Project Summary
This application enables users to:
- Enter personal information (name, email, phone)
- Add education entries (school, study, dates)
- Add work experience entries (company, position, responsibilities, dates)
- Submit and display the complete CV
- Conditional UI (edit ↔ preview) without page reloads
The app uses React state and props to manage form data and reflect changes instantly in the UI. 


## ✨ Key Concepts & Learnings
This project taught me how to:
- Structure a React application into reusable, composable components
- Use state and props to control data flow and UI updates
- Lift state up to manage data across multiple components
- Build dynamic forms and conditionally render input vs view modes
- Think in React’s component-driven architecture rather than imperative DOM manipulation
- Handle user interactions intuitively (edit / submit toggle)
- Understand React rendering behavior such as double invocation in StrictMode (expected in development) 

## Project structure
```
├── README.md
├── dist
│   ├── assets
│   ├── index.html
│   └── logo.svg
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── public
│   └── logo.svg
├── src
│   ├── App.css
│   ├── App.jsx
│   ├── assets
│   ├── components
│   ├── index.css
│   ├── main.jsx
│   └── styles
└── vite.config.js
```
## 🧠 Challenges & Reflections

This was my first React project, and it helped me transition from vanilla JavaScript into a component-based UI paradigm.
At first, managing state across nested components felt challenging — but by lifting state up and organizing logic into smaller pieces, the application became intuitive to manage and scale.
This project built my confidence in building interactive, reactive interfaces that update seamlessly as users interact with them.

## 🏁 Conclusion
The React CV Application cemented my understanding of state management, component architecture, and dynamic UI behavior in React — transforming the way I think about building frontend interfaces.
