import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cabecalho from './components/Cabecalho';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import DetalhesPet from './pages/DetalhesPet';
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada';

function App() {
  return (
    <BrowserRouter>
      <Cabecalho />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/pets" element={<Catalogo />} />
        <Route path="/pets/:id" element={<DetalhesPet />} />
        <Route path="*" element={<PaginaNaoEncontrada />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
