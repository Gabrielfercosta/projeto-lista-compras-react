import { useState } from 'react'
import './App.css'

function App() {

  const [novoNome, setNovoNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [itens, setItens] = useState([]);
  const [mostrarPendentes, setMostrarPendentes] = useState(false);
  const [mostrarComprados, setMostrarComprados] = useState(false);
  const pendentes = itens.filter(i => i.comprado === false);
  const comprados = itens.filter(i => i.comprado === true);
  let marker;
  let itensFiltrados;
  if(mostrarPendentes && mostrarComprados){
    itensFiltrados = itens
    marker = true;
  }else if(!mostrarPendentes && !mostrarComprados){
    itensFiltrados = itens
    marker = true;
  }else if(!mostrarPendentes && mostrarComprados){
    itensFiltrados = itens.filter(i => i.comprado === true)
    marker = false;
  }else if(mostrarPendentes && !mostrarComprados){
    itensFiltrados = itens.filter(i => i.comprado === false)
    marker = true;
  }
  
  function adicionar(){
    if (novoNome.trim() === "") return;
    
    const item = {
      nome: novoNome,
      quantidade: quantidade,
      comprado: false
    };
    setItens([...itens, item]);
    
    setNovoNome("");
    setQuantidade("");
  }
  
  function alternarComprado(indice) {
  const novosItens = itens.map((item, i) => {
    if (i === indice) {
      return { ...item, comprado: !item.comprado };
    }
    return item;
  });
  setItens(novosItens);  
  }

  return(
    <div className='principal'>
      <h1>Lista de Compras</h1>
      <div className='inputs'>
        <p>Item:</p>
        <input type='text' className='inputNome' value={novoNome} onChange={e => setNovoNome(e.target.value)} />
        <p>Quantidade:</p>
        <input type='text' className='inputQuantidade' value={quantidade} onChange={e => setQuantidade(e.target.value)}/>
      </div>
      <button onClick={adicionar}>Adicionar</button>
      <div className='check'>
        <input type="checkbox" checked={mostrarComprados} onChange={() => setMostrarComprados(!mostrarComprados)} />
        <label>Comprados</label>
        <input type="checkbox" checked={mostrarPendentes} onChange={() => setMostrarPendentes(!mostrarPendentes)} />
        <label>Pendentes</label>
      </div>
      <hr />
      <div className='relatorio'>
        <p>Total de Itens: {itens.length}</p>
        <p>Pendentes: {pendentes.length}</p>
        <p>Comprados: {comprados.length}</p>
      </div>
      <ul>
        {itensFiltrados.map((t, i) => (
          <li key={i}>
            <input type="checkbox" checked={t.comprado} onChange={() => alternarComprado(i)} />
            <span style={{ textDecoration: t.comprado && marker===true ? "line-through" : "none" }}>
              {t.nome} (x{t.quantidade})
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;