import { useEffect, useRef, useState } from "react";
import { Search, Bell, ChevronDown } from "lucide-react";
import { useApp } from "../../context/AppContext.jsx";
import img from "../../assets/images";

export default function Topbar() {
  const { search, setSearch, go, unread, resetData } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef(null);

  // Ctrl + K focuses the search box
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="topbar">
      <div className="search-box">
        <Search size={22} strokeWidth={1.8} />
        <input
          ref={inputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search anything..."
        />
      </div>

      <div className="top-right">
        <button className="bell" onClick={() => go("Notifications")}>
          <Bell size={26} strokeWidth={1.7} />
          {unread > 0 && <span className="badge">{unread}</span>}
        </button>

        <div className="profile" onClick={() => setMenuOpen(!menuOpen)}>
          <img src={img.admin} alt="Dinesh Kumar" />
          <div>
            <strong>Dinesh Kumar</strong>
            <small>Institute Admin</small>
          </div>
          <ChevronDown size={18} />
        </div>

        {menuOpen && (
          <div className="profile-menu" onClick={() => setMenuOpen(false)}>
            <button onClick={() => go("Settings")}>Settings</button>
            <button onClick={() => go("Notifications")}>Notifications</button>
            <button onClick={() => window.confirm("Reset all data?") && resetData()}>Reset demo data</button>
          </div>
        )}
      </div>
    </header>
  );
}