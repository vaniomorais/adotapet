import { useNavigate } from 'react-router-dom';
import listaPets from '../data/pets.json';
import CartaoPet from '../components/CartaoPet';
import BotaoAcao from '../components/BotaoAcao';
import { useState } from 'react';
import './Inicio.css';

function Inicio() {
  const navegar = useNavigate();
  const [petsEmDestaque] = useState(() => {
    const petsEmbaralhados = [...listaPets];

        for (let i = petsEmbaralhados.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [petsEmbaralhados[i], petsEmbaralhados[j]] = [
            petsEmbaralhados[j],
            petsEmbaralhados[i],
            ];
        }

        return petsEmbaralhados.slice(0, 3);
        });

  return (
    <main className="container-principal">
      <section className="secao-apresentacao">
        <div className="apresentacao-texto">
          <span className="etiqueta-destaque">Adoção Responsável</span>
          <h1 className="titulo-principal">
            Encontre um novo melhor amigo para chamar de seu
          </h1>
          <p className="subtitulo-principal">
            Conectamos cães, gatos e outros animais resgatados a lares cheios de carinho.
            Conheça os animais disponíveis na sua região e dê o primeiro passo
            para transformar duas vidas.
          </p>
          <div className="apresentacao-botoes">
            <BotaoAcao onClick={() => navegar('/pets')}>
              Ver todos os pets
            </BotaoAcao>
            
          </div>
        </div>

        <div className="apresentacao-destaque-card">
          <div className="cartao-estatistica">
            <strong>+120</strong>
            <span>Pets adotados este ano</span>
          </div>
          <div className="cartao-estatistica">
            <strong>100%</strong>
            <span>Acompanhamento de saúde</span>
          </div>
        </div>
      </section>

      <section className="secao-destaques">
        <div className="cabecalho-secao">
          <h2>Esperando por um lar</h2>
          <p>Alguns dos nossos companheiros que estão prontos para adoção</p>
        </div>

        <div className="grade-pets">
          {petsEmDestaque.map((pet) => (
            <CartaoPet key={pet.id} pet={pet} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Inicio;
