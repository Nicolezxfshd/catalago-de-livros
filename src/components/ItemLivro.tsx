import React from 'react';
import type { PropsItemLivro } from '../types/Book';

const ItemLivro: React.FC<PropsItemLivro> = ({ livro, aoExcluir, aoAtualizarStatus }) => {
  const handleExcluir = () => {
    if (livro._id && window.confirm('Tem certeza que deseja excluir este livro?')) {
      aoExcluir(livro._id);
    }
  };

  const handleAlternarStatus = () => {
    if (livro._id && aoAtualizarStatus) {
      const novoStatus = livro.status === 'Lido' ? 'Não lido' : 'Lido';
      aoAtualizarStatus(livro._id, novoStatus);
    }
  };

  return (
    <div className="item-livro">
      <div className="info-livro">
        <h3>{livro.titulo}</h3>
        <p><strong>Autor:</strong> {livro.autor}</p>
        <p className={`status ${livro.status === 'Lido' ? 'lido' : 'nao-lido'}`}>
          <strong>Status:</strong> {livro.status}
        </p>
      </div>
      <div className="acoes-livro">
        {aoAtualizarStatus && (
          <button 
            onClick={handleAlternarStatus}
            className="btn-status"
            title={`Marcar como ${livro.status === 'Lido' ? 'Não lido' : 'Lido'}`}
          >
            {livro.status === 'Lido' ? '📖' : '✅'}
          </button>
        )}
        <button 
          onClick={handleExcluir}
          className="btn-excluir"
          title="Excluir livro"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ItemLivro;
