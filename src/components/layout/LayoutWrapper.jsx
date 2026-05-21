import { useState } from "react";
import Sidebar from "./Sidebar";
import Header  from "./Header";

export default function LayoutWrapper({ children }) {
  const [activeNav, setActiveNav] = useState("dashboard");

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          {children}
        </main>
      </div>
    </div>
  );
}