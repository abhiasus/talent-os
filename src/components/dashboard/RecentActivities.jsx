import { Landmark, Wallet, Users, CalendarDays, ArrowRight, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext.jsx";
import { timeAgo } from "../../utils/helpers";

// icon + colours for every activity type
const types = {
  student: { icon: Landmark, color: "#2b6cf6", bg: "#e8f0ff" },
  fee: { icon: Wallet, color: "#f59e0b", bg: "#fff0db" },
  faculty: { icon: Users, color: "#2b6cf6", bg: "#e8f0ff" },
  exam: { icon: CalendarDays, color: "#f59e0b", bg: "#fff0db" },
};

export default function RecentActivities() {
  const { db, go } = useApp();

  return (
    <div className="card activities">
      <div className="card-head">
        <h3><Sparkles size={22} color="#f59e0b" /> Recent Activities</h3>
        <button className="link" onClick={() => go("Notifications")}>View All <ArrowRight size={15} /></button>
      </div>

      <ul className="timeline">
        {db.activities.slice(0, 4).map((a, i) => {
          const t = types[a.type] || types.student;
          return (
            <li key={a.id}>
              <span className="dot" style={{ background: i % 2 === 0 ? "#2b6cf6" : "#f59e0b" }} />
              <span className="act-icon" style={{ background: t.bg, color: t.color }}><t.icon size={18} /></span>
              <div className="act-text">
                <strong>{a.title}</strong>
                <small>{a.sub}</small>
              </div>
              <em>{timeAgo(a.time)}</em>
            </li>
          );
        })}
      </ul>
    </div>
  );
}