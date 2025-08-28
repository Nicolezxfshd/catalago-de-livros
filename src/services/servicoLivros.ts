import type { Livro, DadosFormularioLivro } from '../types/Book';

// IMPORTANTE: Substitua 'SEU_ENDPOINT' pelo endpoint que você obteve em https://crudcrud.com
// Exemplo: 'https://crudcrud.com/api/abc123def456/livros'
const URL_API = 'https://crudcrud.com/api/SEU_ENDPOINT/livros';

// Para testar localmente com dados mock, mude para true:
const USAR_DADOS_MOCK = true;

// Dados mock para teste
let livrosMock: Livro[] = [
  { _id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', status: 'Lido' },
  { _id: '2', titulo: '1984', autor: 'George Orwell', status: 'Não lido' },
];

export const servicoLivros = {
  // Buscar todos os livros
  async buscarLivros(): Promise<Livro[]> {
    if (USAR_DADOS_MOCK) {
      return new Promise(resolve => setTimeout(() => resolve([...livrosMock]), 500));
    }
    
    try {
      const resposta = await fetch(URL_API);
      if (!resposta.ok) {
        throw new Error(`Erro HTTP! status: ${resposta.status}`);
      }
      return await resposta.json();
    } catch (erro) {
      console.error('Erro ao buscar livros:', erro);
      throw erro;
    }
  },

  // Adicionar um novo livro
  async adicionarLivro(livro: DadosFormularioLivro): Promise<Livro> {
    if (USAR_DADOS_MOCK) {
      const novoLivro: Livro = {
        _id: Date.now().toString(),
        ...livro
      };
      livrosMock.push(novoLivro);
      return new Promise(resolve => setTimeout(() => resolve(novoLivro), 300));
    }

    try {
      const resposta = await fetch(URL_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(livro),
      });
      
      if (!resposta.ok) {
        throw new Error(`Erro HTTP! status: ${resposta.status}`);
      }
      
      return await resposta.json();
    } catch (erro) {
      console.error('Erro ao adicionar livro:', erro);
      throw erro;
    }
  },

  // Excluir um livro
  async excluirLivro(id: string): Promise<void> {
    if (USAR_DADOS_MOCK) {
      livrosMock = livrosMock.filter(livro => livro._id !== id);
      return new Promise(resolve => setTimeout(() => resolve(), 300));
    }

    try {
      const resposta = await fetch(`${URL_API}/${id}`, {
        method: 'DELETE',
      });
      
      if (!resposta.ok) {
        throw new Error(`Erro HTTP! status: ${resposta.status}`);
      }
    } catch (erro) {
      console.error('Erro ao excluir livro:', erro);
      throw erro;
    }
  },

  // Atualizar status do livro (funcionalidade opcional)
  async atualizarStatusLivro(id: string, status: 'Lido' | 'Não lido'): Promise<Livro> {
    if (USAR_DADOS_MOCK) {
      const livro = livrosMock.find(l => l._id === id);
      if (livro) {
        livro.status = status;
        return new Promise(resolve => setTimeout(() => resolve(livro), 300));
      }
      throw new Error('Livro não encontrado');
    }

    try {
      const resposta = await fetch(`${URL_API}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      
      if (!resposta.ok) {
        throw new Error(`Erro HTTP! status: ${resposta.status}`);
      }
      
      return await resposta.json();
    } catch (erro) {
      console.error('Erro ao atualizar status do livro:', erro);
      throw erro;
    }
  },
};
