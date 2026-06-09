import { useState } from 'react'
import './App.css'

// Parte 2 — Primer componente

/*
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
*/

// Parte 3 — Estado con useState


function Pelicula({ titulo }) {
    const [esFavorita, setEsFavorita] = useState(false)

    return (
        <div 
            style={{ 
                border: '1px solid gray', 
                padding: '10px', 
                margin: '5px',
                backgroundColor: esFavorita ? '#fff3e0' : 'white',
                cursor: 'pointer'
            }}
            onClick={() => setEsFavorita(!esFavorita)}
        >
            <p>
                {titulo} {esFavorita ? '⭐' : '☆'}
            </p>
        </div>
    )
}

function App() {
 const peliculas = ['El Padrino', 'Inception', 'Toy Story', 'Pulp Fiction']
  return (
    <div>
      {/* Parte 2 y parte 3 */}   
      {/* Aquí es donde usamos el componente Pelicula */}

      {/* <Pelicula titulo="El Padrino" />
      <Pelicula titulo="El Padrino II" />
      <Pelicula titulo="El Padrino III" />  */}

      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '10px' }}>
            <h1 style={{ textAlign: 'center', borderBottom: '4px solid gold', paddingBottom: '10px' }}>
                🎬 Mis  Películas  Favoritas
            </h1>

            {peliculas.map((pelicula, indice) => (
                <Pelicula key={indice} titulo={pelicula} />
            ))}

            <p >
                Haz clic en cualquier película para marcarla como favorita ⭐
            </p>
        </div>
    
      
    </div>
  )
}

export default App
