import { Home, Landmark, Users, UserSquare2, UserCog, BookOpen, Boxes, CalendarCheck,
         UserPlus, CreditCard, ClipboardList, Award, Wallet, Bell, BarChart3,
         Settings, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext.jsx";
import img from "../../assets/images";

// [label, icon] in the exact order of the design
const menu = [
  ["Dashboard", Home], ["Institute Details", Landmark], ["Students", Users],
  ["Faculty", UserSquare2], ["Principals", UserCog], ["Courses", BookOpen],
  ["Batches", Boxes], ["Attendance", CalendarCheck],
  ["Pending Registrations", UserPlus], ["Payments", CreditCard],
  ["Examinations", ClipboardList], ["Results", Award],
  ["Fees & Billing", Wallet], ["Notifications", Bell],
  ["Reports", BarChart3], ["Settings", Settings],
];

export default function Sidebar() {
  const { db } = useApp();
  const { institute } = db;

  return (
    <aside className="sidebar">
      <img className="sb-logo" src={img.logo} alt="Artlysoft TalentOS" />

      <div className="college-card" style={{ backgroundImage: `url(${img.sidebar})` }}>
        <h3>{institute.name}</h3>
        <p>{institute.location}</p>
        <span className="active-status"><i /> Active</span>
      </div>

      <nav className="sb-nav">
        {menu.map(([name, Icon]) => (
          <button key={name} className={name === "Dashboard" ? "nav-item active" : "nav-item"}>
            <Icon size={20} strokeWidth={1.8} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div className="ai-card">
        <div className="ai-text">
          <h4>TalentOS AI</h4>
          <p>Your Smart Campus Assistant</p>
          <button onClick={() => alert("TalentOS AI is coming soon!")}>
            Try Now <ArrowRight size={13} />
          </button>
        </div>
        <img src={img.robot} alt="TalentOS AI" />
      </div>

      <div className="sb-footer">
        <span>© 2026 TalentOS. All rights reserved.</span>
        <span>v2.0.0</span>
      </div>
    </aside>
  );
}