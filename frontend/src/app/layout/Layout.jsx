import { Outlet } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import BottomNav from "../../components/BottomNav";

export default function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Header />

        <section className="page-content">
          <Outlet />
        </section>
      </main>

      <BottomNav />
    </div>
  );
}