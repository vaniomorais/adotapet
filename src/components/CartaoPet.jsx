import { useNavigate } from 'react-router-dom';
import BotaoAcao from './BotaoAcao';
import DicaFlutuante from './DicaFlutuante';
import './CartaoPet.css';

function CartaoPet({ pet }) {
  const navegar = useNavigate();

  const abrirDetalhes = () => {
    navegar(`/pets/${pet.id}`);
  };

  return (
    <article className="cartao-pet">
      <div className="cartao-pet-imagem-wrapper">
        <img
          src={pet.foto}
          alt={`Foto de ${pet.nome}, ${pet.especie}`}
          className="cartao-pet-imagem"
        />
        <span className="etiqueta-especie">{pet.especie}</span>
      </div>

      <div className="cartao-pet-corpo">
        <div className="cartao-pet-topo">
          <h3 className="cartao-pet-nome">{pet.nome}</h3>
          <DicaFlutuante
            textoDica={
              pet.vacinado
                ? 'Todas as vacinas básicas em dia'
                : 'Vacinação em andamento'
            }
          >
            <span className="selo-saude">
              {pet.vacinado ? '✓ Vacinado' : 'Em acompanhamento'}
            </span>
          </DicaFlutuante>
        </div>

        <p className="cartao-pet-info">
          {pet.raca} • {pet.idade} • Porte {pet.porte}
        </p>
        <p className="cartao-pet-cidade">📍 {pet.cidade}</p>

        <div className="cartao-pet-rodape">
          <BotaoAcao onClick={abrirDetalhes} larguraTotal>
            Conhecer {pet.nome}
          </BotaoAcao>
        </div>
      </div>
    </article>
  );
}

export default CartaoPet;
