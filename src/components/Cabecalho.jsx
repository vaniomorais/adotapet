import { Link, useLocation } from 'react-router-dom';
import './Cabecalho.css';

function Cabecalho() {
  const localizacao = useLocation();

  const verificarLinkAtivo = (caminho) => {
    if (caminho === '/') {
      return localizacao.pathname === '/';
    }
    return localizacao.pathname.startsWith(caminho);
  };

  return (
    <header className="cabecalho-principal">
      <div className="cabecalho-conteudo">
        <Link to="/" className="marca-logo">
          <span className="icone-pata" aria-hidden="true">🐾</span>
          <span>AdotaPet</span>
        </Link>

        <nav className="menu-navegacao" aria-label="Navegação principal">
          <Link
            to="/"
            className={`link-navegacao ${verificarLinkAtivo('/') ? 'link-ativo' : ''}`}
          >
            Início
          </Link>
          <Link
            to="/pets"
            className={`link-navegacao ${verificarLinkAtivo('/pets') ? 'link-ativo' : ''}`}
          >
            Quero Adotar
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Cabecalho;
