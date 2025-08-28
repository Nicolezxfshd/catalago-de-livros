import React, { useState } from 'react';
import type { PropsFormularioLivro, DadosFormularioLivro } from '../types/Book';

const FormularioLivro: React.FC<PropsFormularioLivro> = ({ aoAdicionarLivro }) => {
  const [dadosFormulario, setDadosFormulario] = useState<DadosFormularioLivro>({
    titulo: '',
    autor: '',
    status: 'Não lido'
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!dadosFormulario.titulo.trim() || !dadosFormulario.autor.trim()) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    aoAdicionarLivro(dadosFormulario);
    
    // Limpar formulário após envio
    setDadosFormulario({
      titulo: '',
      autor: '',
      status: 'Não lido'
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDadosFormulario(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="formulario-livro">
      <h2>Adicionar Novo Livro</h2>
      <form onSubmit={handleSubmit}>
        <div className="campo-formulario">
          <label htmlFor="titulo">Título *</label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            value={dadosFormulario.titulo}
            onChange={handleInputChange}
            placeholder="Digite o título do livro"
            required
          />
        </div>

        <div className="campo-formulario">
          <label htmlFor="autor">Autor *</label>
          <input
            type="text"
            id="autor"
            name="autor"
            value={dadosFormulario.autor}
            onChange={handleInputChange}
            placeholder="Digite o nome do autor"
            required
          />
        </div>

        <div className="campo-formulario">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={dadosFormulario.status}
            onChange={handleInputChange}
          >
            <option value="Não lido">Não lido</option>
            <option value="Lido">Lido</option>
          </select>
        </div>

        <button type="submit" className="btn-adicionar">
          Adicionar Livro
        </button>
      </form>
    </div>
  );
};

export default FormularioLivro;
