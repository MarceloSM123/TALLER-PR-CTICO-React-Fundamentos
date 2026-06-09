import { useState } from 'react'
import './App.css'

// Parte 2 — Primer componente

function Pelicula({ titulo }) {
    return (
        <div style={{ 
            border: '1px solid gray', 
            padding: '10px', 
            margin: '5px' 
        }}>
            <p>{titulo}</p>
        </div>
    )
}

function App() {

  return (
    <div>
      <h1>Mis peliculas favoritas</h1>

      {/* Aquí es donde usamos el componente Pelicula */}

      <Pelicula titulo="El Padrino" />
      <Pelicula titulo="El Padrino II" />
      <Pelicula titulo="El Padrino III" />
      
    </div>
  )
}

export default App
