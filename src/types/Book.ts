export interface Livro {
  _id?: string;
  titulo: string;
  autor: string;
  status: 'Lido' | 'Não lido';
}

export interface DadosFormularioLivro {
  titulo: string;
  autor: string;
  status: 'Lido' | 'Não lido';
}

export interface PropsItemLivro {
  livro: Livro;
  aoExcluir: (id: string) => void;
  aoAtualizarStatus?: (id: string, status: 'Lido' | 'Não lido') => void;
}

export interface PropsListaLivros {
  livros: Livro[];
  aoExcluir: (id: string) => void;
  aoAtualizarStatus?: (id: string, status: 'Lido' | 'Não lido') => void;
}

export interface PropsFormularioLivro {
  aoAdicionarLivro: (livro: DadosFormularioLivro) => void;
}
