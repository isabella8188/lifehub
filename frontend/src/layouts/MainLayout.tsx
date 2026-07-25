import type  { ReactNode } from "react";
import { NavLink } from "react-router-dom";


interface MainLayoutProps {
  children: ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-2xl font-bold">LifeHub</h2>

        <nav className="mt-8 flex flex-col gap-2">

  <NavLink
    to="/"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 transition ${
        isActive
          ? "bg-slate-700 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`
    }
  >
    🏠 Dashboard
  </NavLink>

  <NavLink
    to="/planner"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 transition ${
        isActive
          ? "bg-slate-700 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`
    }
  >
    📅 Planner
  </NavLink>

  <NavLink
    to="/habits"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 transition ${
        isActive
          ? "bg-slate-700 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`
    }
  >
    ✅ Habits
  </NavLink>

  <NavLink
    to="/reading"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 transition ${
        isActive
          ? "bg-slate-700 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`
    }
  >
    📖 Reading
  </NavLink>

  <NavLink
    to="/cycling"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 transition ${
        isActive
          ? "bg-slate-700 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`
    }
  >
    🚴 Cycling
  </NavLink>

  <NavLink
    to="/finance"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 transition ${
        isActive
          ? "bg-slate-700 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`
    }
  >
    💰 Finance
  </NavLink>

  <NavLink
    to="/settings"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 transition ${
        isActive
          ? "bg-slate-700 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`
    }
  >
    ⚙ Settings
  </NavLink>

</nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <header className="bg-white shadow-sm p-5 flex justify-between">
          <h1 className="font-semibold text-lg">Dashboard</h1>

          <div>
            👤 Isabella
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

export default MainLayout;