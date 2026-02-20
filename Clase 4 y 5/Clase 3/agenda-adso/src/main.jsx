import React from 'react'
// React: la librería principal

import ReactDOM from 'react-dom/client'
// ReactDOM: dibuja React en el navegador

import App from './App.jsx'
// Importamos el componente raíz (nuestra Agenda ADSO)

import './index.css'
// Importamos los estilos globales

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    {/* Aquí montamos nuestra Agenda ADSO */}
  </React.StrictMode>,
);
// Cómo se le explica al aprendiz:
// index.html tiene un <div id="root"></div>.
// main.jsx busca ese div.
// main.jsx le dice: “en ese div, pinta <App />”.
// <App /> es la pantalla que nosotros estamos construyendo.
