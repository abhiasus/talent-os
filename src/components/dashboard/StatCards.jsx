import { Users, UsersRound, BookOpen, CalendarCheck, ArrowUp } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext.jsx";
import { sparkData } from "../../data/chartData";

// Small line chart with a dot on the last point
function Spark({ data, color, id }) {
  const rows = data.map((v) => ({ v }));
  const lastDot = (p) =>
    p.index === rows.length - 1 ? <circle key={id} cx={p.cx} cy={p.cy} r={3.5} fill={color} /> : <g key={p.index} />;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={rows} margin={{ top: 6, right: 6, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.25} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#${id})`} dot={lastDot} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default function StatCards() {
  const { totals, attendanceRate } = useApp();

  const cards = [
    { id: "s1", title: "Total Students", value: totals.students.toLocaleString("en-IN"), change: "+12%", icon: Users, color: "#3b6ff0", bg: "#e8f0ff", data: sparkData.students },
    { id: "s2", title: "Total Faculty", value: totals.faculty, change: "+5%", icon: UsersRound, color: "#8b5cf6", bg: "#efe9ff", data: sparkData.faculty },
    { id: "s3", title: "Total Courses", value: totals.courses, change: "+2%", icon: BookOpen, color: "#f59e0b", bg: "#fff0db", data: sparkData.courses },
    { id: "s4", title: "Attendance Rate", value: attendanceRate + "%", change: "+1.2%", icon: CalendarCheck, color: "#22c55e", bg: "#dff6e6", data: sparkData.attendance },
  ];

  return (
    <section className="stats">
      {cards.map((c) => (
        <div className="card stat" key={c.id}>
          <div className="stat-icon" style={{ background: c.bg, color: c.color }}>
            <c.icon size={30} strokeWidth={2} />
          </div>
          <div className="stat-info">
            <p>{c.title}</p>
            <h2>{c.value}</h2>
            <span className="up"><ArrowUp size={13} strokeWidth={3} /> {c.change}</span>
          </div>
          <div className="spark"><Spark data={c.data} color={c.color} id={c.id} /></div>
        </div>
      ))}
    </section>
  );
}