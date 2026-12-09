import { useNavigate, useLocation } from 'react-router-dom';
import BotaoAcao from '../components/BotaoAcao';
import './PaginaNaoEncontrada.css';

function PaginaNaoEncontrada() {
  const navegar = useNavigate();
  const localizacao = useLocation();

  return (
    <main className="container-principal">
      <section className="cartao-erro-404">
        <span className="codigo-erro">404</span>
        <h1>Ops! Página não encontrada</h1>
        <p>
          O endereço <code>{localizacao.pathname}</code> não existe no AdotaPet.
        </p>
        <div className="acoes-erro">
          <BotaoAcao onClick={() => navegar('/')}>
            Voltar para o Início
          </BotaoAcao>
          <BotaoAcao variante="contorno" onClick={() => navegar('/pets')}>
            Ver pets disponíveis
          </BotaoAcao>
        </div>
      </section>
    </main>
  );
}

export default PaginaNaoEncontrada;
