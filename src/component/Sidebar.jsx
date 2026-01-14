import React from "react";
import { Sparkles, Target, Layout, Circle, CheckCircle2 } from "lucide-react";

const Sidebar = ({ 
  isOpen, 
  setIsOpen, 
  filter, 
  setFilter, 
  stats 
}) => {
  const { activeCount, progressPercentage } = stats;

  const filters = [
    { id: "all", label: "All Tasks", icon: Layout },
    { id: "active", label: "In Progress", icon: Circle },
    { id: "completed", label: "Completed", icon: CheckCircle2 },
  ];

  return (
    <aside
      className={`
        fixed md:relative z-40 w-80 h-full bg-white border-r border-slate-100 flex flex-col transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
    >
      <div className="p-8 flex flex-col h-full">
        {/* Brand Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-gradient-to-tr from-violet-600 to-fuchsia-600 p-2.5 rounded-xl shadow-lg shadow-violet-300/50">
              <Sparkles className="text-white w-5 h-5 fill-white/20" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Tasker.
            </h1>
          </div>
          <p className="text-slate-400 text-xs font-bold pl-1 uppercase tracking-widest">
            Workspace
          </p>
        </div>

        {/* Stats Widget */}
        <div className="mb-8 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-700 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-indigo-500/30 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider mb-1">
                  Status
                </p>
                <h3 className="font-semibold text-white/90">Daily Goals</h3>
              </div>
              <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md shadow-sm border border-white/10">
                <Target size={20} className="text-indigo-50" />
              </div>
            </div>

            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-5xl font-bold tracking-tighter">
                {activeCount}
              </span>
              <span className="text-indigo-200 font-medium">pending</span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-indigo-200">
                <span>Progress</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                <div
                  className="h-full bg-gradient-to-r from-white/80 to-white rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Filters */}
        <nav className="space-y-1.5 flex-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">
            Filters
          </p>
          {filters.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setFilter(item.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                filter === item.id
                  ? "bg-violet-50 text-violet-700 shadow-sm border border-violet-100"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
              }`}
            >
              <item.icon
                size={18}
                strokeWidth={2.5}
                className={`transition-colors ${
                  filter === item.id
                    ? "text-fuchsia-500"
                    : "text-slate-400 group-hover:text-slate-500"
                }`}
              />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2 group cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet-200 to-fuchsia-200 border-2 border-white shadow-sm group-hover:scale-105 transition-transform"></div>
            <div>
              <p className="text-sm font-bold text-slate-700 group-hover:text-violet-700 transition-colors">
                My Account
              </p>
              <p className="text-xs text-slate-400">Free Plan</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;