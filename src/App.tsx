import { useState, useEffect } from "react";
import { servicoLivros } from "./services/servicoLivros";
import FormularioLivro from "./components/FormularioLivro";
import ListaLivros from "./components/ListaLivros";
import type { Livro, DadosFormularioLivro } from "./types/Book";
import "./App.css";

function App() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // Carregar livros ao iniciar
  useEffect(() => {
    carregarLivros();
  }, []);

  const carregarLivros = async () => {
    try {
      setCarregando(true);
      setErro(null);
      const livrosCarregados = await servicoLivros.buscarLivros();
      setLivros(livrosCarregados);
    } catch (e) {
      setErro("Erro ao carregar livros.");
    } finally {
      setCarregando(false);
    }
  };

  const adicionarLivro = async (novoLivro: DadosFormularioLivro) => {
    try {
      setErro(null);
      const livroAdicionado = await servicoLivros.adicionarLivro(novoLivro);
      setLivros((prev) => [...prev, livroAdicionado]);
    } catch (e) {
      setErro("Erro ao adicionar livro.");
    }
  };

  const excluirLivro = async (id: string) => {
    try {
      setErro(null);
      await servicoLivros.excluirLivro(id);
      setLivros((prev) => prev.filter((livro) => livro._id !== id));
    } catch (e) {
      setErro("Erro ao excluir livro.");
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Catálogo de Livros</h1>
        <p>Adicione, visualize e exclua seus livros</p>
      </header>

      <main className="app-main">
        {erro && (
          <div className="mensagem-erro">
            <p>{erro}</p>
            <button onClick={carregarLivros} className="btn-tentar-novamente">
              Tentar Novamente
            </button>
          </div>
        )}

        <FormularioLivro aoAdicionarLivro={adicionarLivro} />

        {carregando ? (
          <p>Carregando livros...</p>
        ) : (
          <ListaLivros livros={livros} aoExcluir={excluirLivro} />
        )}
      </main>
    </div>
  );
}

export default App;


