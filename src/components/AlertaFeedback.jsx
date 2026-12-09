import './AlertaFeedback.css';

function AlertaFeedback({ tipo = 'sucesso', titulo, mensagem, aoFechar }) {
  if (!mensagem) return null;

  return (
    <div className={`alerta-feedback alerta-${tipo}`} role="alert">
      <div className="alerta-conteudo">
        {titulo && <strong className="alerta-titulo">{titulo}</strong>}
        <p className="alerta-mensagem">{mensagem}</p>
      </div>
      {aoFechar && (
        <button
          type="button"
          className="alerta-botao-fechar"
          onClick={aoFechar}
          aria-label="Fechar aviso"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default AlertaFeedback;
