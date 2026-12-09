import { useState } from 'react';
import './DicaFlutuante.css';

function DicaFlutuante({ textoDica, children }) {
  const [visivel, setVisivel] = useState(false);

  return (
    <span
      className="recipiente-dica"
      onMouseEnter={() => setVisivel(true)}
      onMouseLeave={() => setVisivel(false)}
      onFocus={() => setVisivel(true)}
      onBlur={() => setVisivel(false)}
    >
      {children}
      {visivel && (
        <span className="balao-dica" role="tooltip">
          {textoDica}
        </span>
      )}
    </span>
  );
}

export default DicaFlutuante;
