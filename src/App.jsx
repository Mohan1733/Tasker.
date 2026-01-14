import React, { useState } from "react";
import Sidebar from "./component/Sidebar";
import TodoContent from "./component/TodoContent";

const App = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Finish React project", completed: true },
    { id: 3, text: "Call mom", completed: false },
  ]);

  const [filter, setFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeCount = todos.filter((t) => !t.completed).length;
  const totalCount = todos.length;
  const progressPercentage =
    totalCount === 0
      ? 0
      : Math.round(((totalCount - activeCount) / totalCount) * 100);

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-800 overflow-hidden">
      
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        filter={filter}
        setFilter={setFilter}
        stats={{ activeCount, totalCount, progressPercentage }}
      />

      <TodoContent
        todos={todos}
        setTodos={setTodos}
        filter={filter}
        activeCount={activeCount}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      
    </div>
  );
};

export default App;