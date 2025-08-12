import { useState } from 'react'
import './App.css'
import Saudar from './components/saudar.jsx'
import Rodape from './components/rodape.jsx'

function App() {
  const nome = "Josué"
  const trabalho = "pedreiro"
  return (
    <div className="cartao">
      {Saudar()}
      <h2>{nome}</h2>
      <p>Profissão: {trabalho}</p>
      {Rodape()}
    </div>
  )
}

export default App
