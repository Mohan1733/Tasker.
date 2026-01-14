import React, { useState } from "react";
import { 
  Menu, Plus, Sparkles, Check, Edit3, Trash2, X 
} from "lucide-react";

const TodoContent = ({ 
  todos, 
  setTodos, 
  filter, 
  activeCount, 
  setSidebarOpen, 
  sidebarOpen 
}) => {
  // Local state for Inputs and Editing
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // --- Logic Handlers ---
  const handleAdd = () => {
    if (!input.trim()) return;
    setTodos([{ id: Date.now(), text: input, completed: false }, ...todos]);
    setInput("");
  };

  const handleToggle = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const handleSaveEdit = (id) => {
    if (!editText.trim()) return;
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: editText } : t)));
    setEditId(null);
    setEditText("");
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  // --- Derived State ---
  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="flex-1 flex flex-col h-full relative bg-gradient-to-br from-slate-50 via-slate-50 to-violet-50/50">
      {/* Mobile Menu Button */}
      <button
        className="md:hidden absolute top-4 right-4 z-50 p-2 bg-white rounded-lg shadow-sm border"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu size={20} />
      </button>

      {/* Header */}
      <header className="px-8 py-8 md:pt-12 md:px-12 flex-shrink-0">
        <div className="max-w-4xl mx-auto w-full">
          <div className="flex justify-between items-end mb-2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 capitalize tracking-tight">
              {filter === "all" ? "Good Morning" : filter}
            </h2>
            <span className="hidden md:block text-slate-400 font-semibold text-xs uppercase tracking-wider bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
              {today}
            </span>
          </div>
          <p className="text-slate-500 font-medium text-lg">
            You've got {activeCount} tasks on your plate.
          </p>
        </div>
      </header>

      {/* Input */}
      <div className="px-8 pb-6 md:px-12 flex-shrink-0">
        <div className="max-w-4xl mx-auto w-full relative group z-20">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            className="block w-full pl-6 pr-24 py-5 bg-white border-0 text-slate-800 placeholder:text-slate-400/80 focus:ring-4 focus:ring-violet-500/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] rounded-2xl text-lg font-medium transition-all duration-300 hover:shadow-[0_15px_40px_-10px_rgba(139,92,246,0.1)]"
            placeholder="What needs to be done?"
          />
          <button
            onClick={handleAdd}
            disabled={!input.trim()}
            className="absolute right-3 top-3 bottom-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-0 disabled:scale-90 text-white px-6 rounded-xl font-bold text-sm transition-all duration-300 shadow-lg shadow-slate-200 flex items-center gap-2"
          >
            <Plus size={18} strokeWidth={3} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-8 pb-10 md:px-12 custom-scrollbar">
        <div className="max-w-4xl mx-auto w-full space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center opacity-60">
              <div className="bg-white p-6 rounded-full mb-4 shadow-sm border border-slate-100">
                <Sparkles size={32} className="text-violet-400 fill-violet-100" />
              </div>
              <p className="text-slate-800 font-bold text-xl">All caught up!</p>
              <p className="text-slate-400 text-base mt-1">
                Enjoy your free time or add a new task.
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className={`group flex items-center gap-4 p-4 pl-5 rounded-2xl transition-all duration-300 border ${
                  todo.completed
                    ? "bg-slate-50/50 border-transparent opacity-60 scale-[0.99]"
                    : "bg-white border-transparent shadow-sm hover:shadow-md hover:shadow-violet-500/5 hover:-translate-y-0.5 hover:border-violet-100"
                }`}
              >
                <button
                  onClick={() => handleToggle(todo.id)}
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-[2px] flex items-center justify-center transition-all duration-300 ${
                    todo.completed
                      ? "bg-gradient-to-br from-violet-500 to-fuchsia-500 border-transparent shadow-sm"
                      : "border-slate-300 hover:border-violet-400 bg-transparent"
                  }`}
                >
                  <Check
                    size={12}
                    className={`text-white transition-transform duration-300 ${
                      todo.completed ? "scale-100" : "scale-0 rotate-180"
                    }`}
                    strokeWidth={4}
                  />
                </button>

                <div className="flex-1 min-w-0">
                  {editId === todo.id ? (
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSaveEdit(todo.id);
                        if (e.key === "Escape") handleCancelEdit();
                      }}
                      autoFocus
                      className="w-full bg-transparent border-b-2 border-fuchsia-500 focus:outline-none text-slate-800 font-medium pb-1"
                    />
                  ) : (
                    <span
                      onClick={() => handleToggle(todo.id)}
                      className={`block text-[17px] cursor-pointer select-none transition-all duration-300 ${
                        todo.completed
                          ? "text-slate-400 line-through decoration-slate-300 decoration-2"
                          : "text-slate-700 font-medium"
                      }`}
                    >
                      {todo.text}
                    </span>
                  )}
                </div>

                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
                  {editId === todo.id ? (
                    <>
                      <button
                        onClick={() => handleSaveEdit(todo.id)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-xl transition"
                      >
                        <Check size={18} />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition"
                      >
                        <X size={18} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(todo.id, todo.text)}
                        className="p-2.5 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition"
                        title="Edit"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(todo.id)}
                        className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}

          {todos.some((t) => t.completed) && (
            <div className="pt-8 flex justify-center pb-8">
              <button
                onClick={clearCompleted}
                className="group text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-2 px-4 py-2 rounded-full hover:bg-rose-50"
              >
                <Trash2 size={14} className="group-hover:animate-bounce" />
                Clear completed
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default TodoContent;