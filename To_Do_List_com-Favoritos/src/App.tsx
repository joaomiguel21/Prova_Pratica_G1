import { useState } from "react";
import To_Do_List from "./components/To_Do_List";
import type { To_Do } from "./components/To_Do";

export default function App() {
  const [toDos, setToDos] = useState<To_Do[]>([
    { id: 1, titulo: "Tarefa 1", completo: false, favorito: false },
    { id: 2, titulo: "Tarefa 2", completo: true, favorito: true },
  ]);
  const [newToDo, setNewToDo] = useState("");

  const addToDo = () => {
    if (!newToDo.trim()) return;
    setToDos([
      ...toDos,
      { id: Date.now(), titulo: newToDo, completo: false, favorito: false },
    ]);
    setNewToDo("");
  };

  const toggle = (id: number) => {
    setToDos((prev) =>
      prev.map((to_do) =>
        to_do.id === id ? { ...to_do, completo: !to_do.completo } : to_do
      )
    );
  };

  const toggleFavorite = (id: number) => {
    setToDos((prev) =>
      prev.map((to_do) =>
        to_do.id === id ? { ...to_do, favorito: !to_do.favorito } : to_do
      )
    );
  };

  return (
    <div>
      <h1>Minha To-Do List</h1>
      <div>
        <input
          type="text"
          value={newToDo}
          onChange={(e) => setNewToDo(e.target.value)}
          placeholder="Nova tarefa"
        />
        <button onClick={addToDo}> Adicionar </button>
      </div>
        <To_Do_List To_Dos={toDos} toggle={toggle} toggleFavorite={toggleFavorite} />
    </div>
  );
}