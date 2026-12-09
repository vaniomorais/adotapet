import { useState, useEffect } from 'react';
import dadosPets from '../data/pets.json';
import CartaoPet from '../components/CartaoPet';
import BotaoAcao from '../components/BotaoAcao';
import DicaFlutuante from '../components/DicaFlutuante';
import './Catalogo.css';

function Catalogo() {
  const [pets, setPets] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [termoBusca, setTermoBusca] = useState('');
  const [filtroEspecie, setFiltroEspecie] = useState('Todos');

  useEffect(() => {
    // Simula o tempo de resposta de uma API lendo o arquivo JSON local
    const temporizador = setTimeout(() => {
      setPets(dadosPets);
      setCarregando(false);
    }, 500);

    return () => clearTimeout(temporizador);
  }, []);

  const petsFiltrados = pets.filter((pet) => {
    const correspondeEspecie =
      filtroEspecie === 'Todos' || pet.especie === filtroEspecie;

    const termoLimpo = termoBusca.toLowerCase().trim();
    const correspondeBusca =
      pet.nome.toLowerCase().includes(termoLimpo) ||
      pet.cidade.toLowerCase().includes(termoLimpo) ||
      pet.especie.toLowerCase().includes(termoLimpo) ||
      pet.raca.toLowerCase().includes(termoLimpo);

    return correspondeEspecie && correspondeBusca;
  });

  const limparFiltros = () => {
    setTermoBusca('');
    setFiltroEspecie('Todos');
  };

  return (
    <main className="container-principal">
      <header className="catalogo-cabecalho">
        <h1>Pets Disponíveis para Adoção</h1>
        <p>Filtre por espécie ou busque pelo nome, raça ou cidade.</p>
      </header>

      <section className="barra-filtros" aria-label="Filtros de busca">
        <div className="campo-busca-grupo">
          <label htmlFor="campo-pesquisa" className="rotulo-oculto">
            Buscar pet
          </label>
          <input
            id="campo-pesquisa"
            type="text"
            className="input-busca"
            placeholder="Ex: Paçoca, Goiânia, Caramelo..."
            value={termoBusca}
            onChange={(e) => setTermoBusca(e.target.value)}
          />
        </div>

        <div className="botoes-especie">
          {['Todos', 'Cachorro', 'Gato'].map((especie) => (
            <button
              key={especie}
              type="button"
              className={`filtro-pill ${
                filtroEspecie === especie ? 'filtro-pill-ativo' : ''
              }`}
              onClick={() => setFiltroEspecie(especie)}
            >
              {especie}
            </button>
          ))}

          {(termoBusca || filtroEspecie !== 'Todos') && (
            <DicaFlutuante textoDica="Remover todos os filtros aplicados">
              <BotaoAcao variante="contorno" onClick={limparFiltros}>
                Limpar
              </BotaoAcao>
            </DicaFlutuante>
          )}
        </div>
      </section>

      {carregando ? (
        <div className="indicador-carregamento" role="status">
          <div className="spinner-carregamento"></div>
          <p>Carregando lista de pets...</p>
        </div>
      ) : petsFiltrados.length === 0 ? (
        <div className="estado-vazio">
          <h3>Nenhum pet encontrado</h3>
          <p>
            Não encontramos nenhum animal com os filtros informados. Tente
            buscar por outro termo.
          </p>
          <BotaoAcao onClick={limparFiltros}>Mostrar todos os pets</BotaoAcao>
        </div>
      ) : (
        <section className="grade-pets">
          {petsFiltrados.map((pet) => (
            <CartaoPet key={pet.id} pet={pet} />
          ))}
        </section>
      )}
    </main>
  );
}

export default Catalogo;
