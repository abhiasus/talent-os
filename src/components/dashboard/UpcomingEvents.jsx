import { CalendarDays, Clock, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext.jsx";
import { getDay, getMonth, formatTime } from "../../utils/helpers";

export default function UpcomingEvents() {
  const { db, go } = useApp();
  // earliest date first, show 3
  const events = [...db.events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);

  return (
    <div className="card events">
      <div className="card-head">
        <h3 className="small-title"><CalendarDays size={22} color="#2b6cf6" /> Upcoming Events</h3>
        <button className="link" onClick={() => go("Events")}>View Calendar <ArrowRight size={15} /></button>
      </div>

      <ul>
        {events.map((e) => (
          <li key={e.id}>
            <div className="date-badge"><b>{getDay(e.date)}</b><span>{getMonth(e.date)}</span></div>
            <div className="ev-text">
              <strong>{e.title}</strong>
              <small>{e.description}</small>
            </div>
            <span className="ev-time"><Clock size={15} /> {formatTime(e.time)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}