import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/sidebar/Sidebar";

import "../styles/layout.css";

function MainLayout({ children }) {
  return (
    <div className="layout">
      <Navbar />

      <div className="layout-body">
        <Sidebar />

        <main className="layout-content">{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;