import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import dadosPets from '../data/pets.json';
import BotaoAcao from '../components/BotaoAcao';
import AlertaFeedback from '../components/AlertaFeedback';
import DicaFlutuante from '../components/DicaFlutuante';
import './DetalhesPet.css';

function DetalhesPet() {
  const { id } = useParams();
  const navegar = useNavigate();

  const [pet, setPet] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const [nomeAdotante, setNomeAdotante] = useState('');
  const [telefone, setTelefone] = useState('');
  const [tipoMoradia, setTipoMoradia] = useState('Casa com quintal');
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      const petEncontrado = dadosPets.find((item) => item.id === id);
      setPet(petEncontrado || null);
      setCarregando(false);
    }, 350);

    return () => clearTimeout(temporizador);
  }, [id]);

  const enviarSolicitacao = (evento) => {
    evento.preventDefault();

    if (nomeAdotante.trim().length < 3 || telefone.trim().length < 8) {
      setFeedback({
        tipo: 'erro',
        titulo: 'Dados incompletos',
        mensagem:
          'Por favor, informe seu nome completo e um telefone válido para contato.',
      });
      return;
    }

    setFeedback({
      tipo: 'sucesso',
      titulo: `Solicitação enviada para adotar ${pet.nome}!`,
      mensagem: `Obrigado, ${nomeAdotante}. Nossa equipe entrará em contato pelo número ${telefone} em até 24 horas.`,
    });

    setNomeAdotante('');
    setTelefone('');
  };

  if (carregando) {
    return (
      <main className="container-principal">
        <div className="indicador-carregamento" role="status">
          <div className="spinner-carregamento"></div>
          <p>Buscando informações do pet...</p>
        </div>
      </main>
    );
  }

  if (!pet) {
    return (
      <main className="container-principal">
        <AlertaFeedback
          tipo="aviso"
          titulo="Pet não encontrado"
          mensagem="O animal que você tentou acessar não existe ou já foi adotado."
        />
        <BotaoAcao onClick={() => navegar('/pets')}>
          Voltar para o catálogo
        </BotaoAcao>
      </main>
    );
  }

  return (
    <main className="container-principal">
      <div className="barra-voltar">
        <BotaoAcao variante="contorno" onClick={() => navegar('/pets')}>
          ← Voltar para lista
        </BotaoAcao>
      </div>

      <section className="detalhes-grid">
        <div className="detalhes-coluna-foto">
          <img
            src={pet.foto}
            alt={`Foto de ${pet.nome}`}
            className="detalhes-imagem"
          />
        </div>

        <div className="detalhes-coluna-info">
          <div className="detalhes-cabecalho">
            <h1>{pet.nome}</h1>
            <span className="detalhes-cidade">📍 {pet.cidade}</span>
          </div>

          <div className="lista-selos">
            <span className="selo-caracteristica">{pet.especie}</span>
            <span className="selo-caracteristica">{pet.raca}</span>
            <span className="selo-caracteristica">{pet.idade}</span>
            <span className="selo-caracteristica">Porte {pet.porte}</span>
            <DicaFlutuante textoDica="Cartão de vacinação conferido pelo abrigo">
              <span className="selo-caracteristica selo-positivo">
                {pet.vacinado ? '✓ Vacinado' : 'Vacina pendente'}
              </span>
            </DicaFlutuante>
            <DicaFlutuante textoDica="Procedimento cirúrgico preventivo">
              <span className="selo-caracteristica selo-positivo">
                {pet.castrado ? '✓ Castrado' : 'Castração agendada'}
              </span>
            </DicaFlutuante>
          </div>

          <div className="bloco-descricao">
            <h3>Sobre {pet.nome}</h3>
            <p>{pet.descricao}</p>
            <p className="texto-temperamento">
              <strong>Temperamento:</strong> {pet.temperamento}
            </p>
          </div>

          <form className="formulario-adocao" onSubmit={enviarSolicitacao}>
            <h3>Demonstrar interesse na adoção</h3>

            {feedback && (
              <AlertaFeedback
                tipo={feedback.tipo}
                titulo={feedback.titulo}
                mensagem={feedback.mensagem}
                aoFechar={() => setFeedback(null)}
              />
            )}

            <div className="campo-formulario">
              <label htmlFor="nome-adotante">Seu nome completo</label>
              <input
                id="nome-adotante"
                type="text"
                placeholder="Digite seu nome"
                value={nomeAdotante}
                onChange={(e) => setNomeAdotante(e.target.value)}
              />
            </div>

            <div className="linha-dupla-formulario">
              <div className="campo-formulario">
                <label htmlFor="telefone-adotante">WhatsApp / Telefone</label>
                <input
                  id="telefone-adotante"
                  type="tel"
                  placeholder="(62) 99999-9999"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                />
              </div>

              <div className="campo-formulario">
                <label htmlFor="tipo-moradia">Onde o pet vai morar?</label>
                <select
                  id="tipo-moradia"
                  value={tipoMoradia}
                  onChange={(e) => setTipoMoradia(e.target.value)}
                >
                  <option value="Casa com quintal">Casa com quintal</option>
                  <option value="Apartamento telado">Apartamento telado</option>
                  <option value="Chácara ou sítio">Chácara ou sítio</option>
                </select>
              </div>
            </div>

            <BotaoAcao tipo="submit" variante="secundario" larguraTotal>
              Quero adotar {pet.nome}
            </BotaoAcao>
          </form>
        </div>
      </section>
    </main>
  );
}

export default DetalhesPet;
