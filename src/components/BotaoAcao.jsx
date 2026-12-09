import './BotaoAcao.css';

function BotaoAcao({
  children,
  onClick,
  tipo = 'button',
  variante = 'primario',
  desabilitado = false,
  larguraTotal = false,
}) {
  const classesBotao = [
    'botao-acao',
    `botao-${variante}`,
    larguraTotal ? 'botao-largura-total' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={tipo}
      className={classesBotao}
      onClick={onClick}
      disabled={desabilitado}
    >
      {children}
    </button>
  );
}

export default BotaoAcao;
