import { useState } from "react";
import { BarChart3 } from "lucide-react";
import { ComposedChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { chartData } from "../../data/chartData";

const filters = ["This Month", "Last 3 Months", "This Year"];

export default function AcademicOverview() {
  const [filter, setFilter] = useState("This Month"); // selected date filter
  const d = chartData[filter];

  // build rows for the selected filter
  const rows = d.names.map((name, i) => ({ name, students: d.students[i], faculty: d.faculty[i] }));
  const last = rows.length - 1;

  // dot on every point, label bubble on the last point
  const makeDot = (color, label) => (p) => {
    if (p.cx == null) return <g key={p.index} />;
    return (
      <g key={p.index}>
        <circle cx={p.cx} cy={p.cy} r={4} fill={color} stroke="#fff" strokeWidth={1.5} />
        {p.index === last && (
          <g>
            <rect x={p.cx - 24} y={p.cy - 13} width={46} height={26} rx={8} fill={color} />
            <text x={p.cx - 1} y={p.cy + 4.5} textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="600">{label}</text>
          </g>
        )}
      </g>
    );
  };

  return (
    <div className="card academic">
      <div className="card-head">
        <h3><BarChart3 size={22} color="#2b6cf6" /> Academic Overview</h3>
        <div className="filters">
          {filters.map((f) => (
            <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      <div className="legend">
        <span><i style={{ background: "#2b6cf6" }} /> Students</span>
        <span><i style={{ background: "#f59e0b" }} /> Faculty</span>
      </div>

      <div className="chart-box">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={rows} margin={{ top: 10, right: 34, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2b6cf6" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#2b6cf6" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gOrange" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#e6ecf8" strokeDasharray="0" />
            <XAxis dataKey="name" ticks={d.ticks} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#475569" }} interval={0} />
            <YAxis domain={[0, 1200]} ticks={[0, 300, 600, 900, 1200]} axisLine={false} tickLine={false}
                   tick={{ fontSize: 12, fill: "#475569" }} width={46} tickFormatter={(v) => (v === 1200 ? "1.2K" : v)} />
            <Area type="monotone" dataKey="students" stroke="#2b6cf6" strokeWidth={2.2} fill="url(#gBlue)" dot={makeDot("#2b6cf6", d.studentLabel)} isAnimationActive={false} />
            <Area type="monotone" dataKey="faculty" stroke="#f59e0b" strokeWidth={2.2} fill="url(#gOrange)" dot={makeDot("#f59e0b", d.facultyLabel)} isAnimationActive={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}