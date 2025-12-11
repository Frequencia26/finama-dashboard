import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home/Home"
import ResultadosEspecificos from "./pages/ResultadosEspecificos/ResultadosEspecificos"
import ResultadosGerais from "./pages/ResultadosGerais/ResultadosGerais"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/geral' element={<ResultadosGerais />} />
        <Route path='/resultados' element={<ResultadosEspecificos />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
