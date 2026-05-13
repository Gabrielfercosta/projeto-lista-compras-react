import { useState } from "react"
import "./App.css"

function App() {
  const [itens, setItens] = useState([])
  const [nome, setNome] = useState("")
  const [quantidade, setQuantidade] = useState(1)
  const [filtro, setFiltro] = useState("todos")

  function adicionarItem() {
    if (!nome.trim()) return
    setItens(prev => [...prev, {
      id: Date.now(),
      nome,
      quantidade: Number(quantidade),
      comprado: false
    }])
    setNome("")
    setQuantidade(1)
  }

  function removerItem(id) {
    setItens(prev => prev.filter(item => item.id !== id))
  }

  function toggleComprado(id) {
    setItens(prev => prev.map(item =>
      item.id === id ? { ...item, comprado: !item.comprado } : item
    ))
  }

  const itensFiltrados = itens.filter(item => {
    if (filtro === "pendentes") return !item.comprado
    if (filtro === "comprados") return item.comprado
    return true
  })

  const totalItens = itens.length
  const totalPendentes = itens.filter(item => !item.comprado).length

  return (
    <div>
      <h1>Lista de Compras</h1>
      <p>Total: {totalItens} | Pendentes: {totalPendentes}</p>
      <div>
        <input
          value={nome}
          onChange={e => setNome(e.target.value)}
          placeholder="Nome do item"
        />
        <input
          type="number"
          value={quantidade}
          onChange={e => setQuantidade(e.target.value)}
          min={1}
        />
        <button onClick={adicionarItem}>Adicionar</button>
      </div>
      <div>
        <button onClick={() => setFiltro("todos")}>Todos</button>
        <button onClick={() => setFiltro("pendentes")}>Pendentes</button>
        <button onClick={() => setFiltro("comprados")}>Comprados</button>
      </div>
      <ul>
        {itensFiltrados.map(item => (
          <li key={item.id}>
            <input
              type="checkbox"
              checked={item.comprado}
              onChange={() => toggleComprado(item.id)}
            />
            <span style={{ textDecoration: item.comprado ? "line-through" : "none" }}>
              {item.nome} — {item.quantidade}x
            </span>
            <button onClick={() => removerItem(item.id)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App