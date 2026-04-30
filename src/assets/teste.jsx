import { useState } from 'react'
import './App.css'

function App() {
  const [novoNome, setNovoNome] = useState("");
  const [novaQuantidade, setNovaQuantidade] = useState("");
  const [itens, setItens] = useState([]);

  function adicionar() {
    if (novoNome.trim() === "") return;
    
    const novoItem = { 
      nome: novoNome, 
      quantidade: novaQuantidade, 
      comprado: false 
    };
    setItens([...itens, novoItem]);
    
    setNovoNome("");
    setNovaQuantidade("");
  }

  function limpar() {
    setItens([]);
  }

  function remover(indiceParaRemover) {
    setItens(itens.filter((t, i) => i !== indiceParaRemover));
  }

  function alternar(indice) {
  setItens(itens.map((item, i) => 
    i === indice ? { ...item, comprado: !item.comprado } : item
  ));
  }

  return (
    <div>
      <div className='principal'>
        <input type="text" value={novoNome} onChange={e => setNovoNome(e.target.value)} />
        <input type="number" value={novaQuantidade} onChange={e => setNovaQuantidade(e.target.value)} />
        <button onClick={adicionar}>Adicionar</button>
        <button onClick={limpar}>Limpar Tudo</button>

        <ul>
          {itens.map((t, i) => (
          <li key={i}>
            <span 
              onClick={() => alternar(i)}
              style={{ textDecoration: t.comprado ? "line-through" : "none", cursor: "pointer" }}
            >
              {t.nome} (x{t.quantidade})
            </span>
            <button onClick={() => remover(i)}>X</button>
          </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;