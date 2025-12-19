import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home/Home"
import ResultadosEspecificos from "./pages/ResultadosEspecificos/ResultadosEspecificos"
import ResultadosGerais from "./pages/ResultadosGerais/ResultadosGerais"
import Turmas from "./pages/Turmas/Turmas"
import Professores from "./pages/Professores/Professores"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/geral' element={<ResultadosGerais />} />
        <Route path='/resultados' element={<ResultadosEspecificos />} />
        <Route path='/turmas' element={<Turmas />} />
        <Route path='/professores' element={<Professores />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
