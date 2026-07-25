import type  { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-2xl font-bold">LifeHub</h2>

        <nav className="mt-8 space-y-4">
          <p>🏠 Dashboard</p>
          <p>📅 Planner</p>
          <p>✅ Habits</p>
          <p>📖 Reading</p>
          <p>🚴 Cycling</p>
          <p>💰 Finance</p>
          <p>⚙ Settings</p>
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