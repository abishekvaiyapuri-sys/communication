import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "./DashboardLayout.css";

export default function DashboardLayout({ children, onLogout }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Dashboard");

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSelect = (item) => {
    setActive(item);
    setOpen(false);
  };

  return (
    <div className="layout">
      <Sidebar
        open={open}
        active={active}
        onSelect={handleSelect}
        onClose={() => setOpen(false)}
        onLogout={onLogout}
      />

      <div className="main">
        <Header menuOpen={open} onMenuClick={() => setOpen(true)} />
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
