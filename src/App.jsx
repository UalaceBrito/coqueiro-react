import { Routes, Route } from 'react-router-dom'
import styled from 'styled-components'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Sobre from './pages/Sobre.jsx'
import Contato from './pages/Contato.jsx'

const Main = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
`

function NotFound() {
  return (
    <div>
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe.</p>
    </div>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Main>
    </>
  )
}

export default App
