import Sidebar from "./components/layout/Sidebar.jsx";
import Topbar from "./components/layout/Topbar.jsx";
import Dashboard from "./components/pages/Dashboard.jsx";

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <div className="swoosh-blue" />
        <div className="swoosh-orange" />
        <Topbar />
        <div className="content">
          <Dashboard />
        </div>
      </div>
    </div>
  );
}