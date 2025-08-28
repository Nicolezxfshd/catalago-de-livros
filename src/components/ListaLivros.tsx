import React from 'react';
import type { PropsListaLivros } from '../types/Book';
import ItemLivro from './ItemLivro';

const ListaLivros: React.FC<PropsListaLivros> = ({ livros, aoExcluir, aoAtualizarStatus }) => {
  if (livros.length === 0) {
    return (
      <div className="lista-vazia">
        <h3>Nenhum livro encontrado</h3>
        <p>Adicione seu primeiro livro usando o formulário acima.</p>
      </div>
    );
  }

  const livrosLidos = livros.filter(livro => livro.status === 'Lido');
  const livrosNaoLidos = livros.filter(livro => livro.status === 'Não lido');

  return (
    <div className="lista-livros">
      <div className="estatisticas">
        <h2>Minha Biblioteca</h2>
        <p>
          <strong>Total:</strong> {livros.length} livros | 
          <strong> Lidos:</strong> {livrosLidos.length} | 
          <strong> Não lidos:</strong> {livrosNaoLidos.length}
        </p>
      </div>

      {livrosNaoLidos.length > 0 && (
        <div className="secao-livros">
          <h3>📚 Livros para Ler ({livrosNaoLidos.length})</h3>
          <div className="grid-livros">
            {livrosNaoLidos.map((livro) => (
              <ItemLivro
                key={livro._id}
                livro={livro}
                aoExcluir={aoExcluir}
                aoAtualizarStatus={aoAtualizarStatus}
              />
            ))}
          </div>
        </div>
      )}

      {livrosLidos.length > 0 && (
        <div className="secao-livros">
          <h3>✅ Livros Lidos ({livrosLidos.length})</h3>
          <div className="grid-livros">
            {livrosLidos.map((livro) => (
              <ItemLivro
                key={livro._id}
                livro={livro}
                aoExcluir={aoExcluir}
                aoAtualizarStatus={aoAtualizarStatus}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ListaLivros;
