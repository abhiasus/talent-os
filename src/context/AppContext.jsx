import { createContext, useContext, useEffect, useState } from "react";
import initialData from "../data/initialData";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  // All data lives in one object (db) and is saved in LocalStorage.
  const [db, setDb] = useState(() => {
    try {
      const saved = localStorage.getItem("talentos_db");
      return saved ? JSON.parse(saved) : initialData;
    } catch {
      return initialData;
    }
  });
  const [page, setPage] = useState("Dashboard"); // current page
  const [search, setSearch] = useState("");      // top search text
  const [pending, setPending] = useState(null);  // page whose "Add" form should open

  useEffect(() => {
    localStorage.setItem("talentos_db", JSON.stringify(db));
  }, [db]);

  // Go to a page. openForm=true also opens its "Add" form (used by Quick Access).
  const go = (name, openForm = false) => {
    setPage(name);
    setSearch("");
    if (openForm) setPending(name);
  };

  // Add a record. "act" (optional) adds a line in Recent Activities.
  const add = (collection, item, act) =>
    setDb((d) => {
      const next = { ...d, [collection]: [...d[collection], { ...item, id: Date.now() }] };
      if (act) {
        next.activities = [{ id: Date.now() + 1, ...act, time: Date.now() }, ...d.activities].slice(0, 20);
      }
      return next;
    });

  const update = (collection, id, values) =>
    setDb((d) => ({ ...d, [collection]: d[collection].map((r) => (r.id === id ? { ...r, ...values } : r)) }));

  const remove = (collection, id) =>
    setDb((d) => ({ ...d, [collection]: d[collection].filter((r) => r.id !== id) }));

  const saveInstitute = (values) => setDb((d) => ({ ...d, institute: { ...d.institute, ...values } }));
  const resetData = () => setDb(initialData);

  // ---- values shown on the dashboard cards ----
  const totals = {
    students: db.base.students + db.students.length,
    faculty: db.base.faculty + db.faculty.length,
    courses: db.base.courses + db.courses.length,
  };

  // Attendance % from real records (96.5 until records are added)
  const present = db.attendance.filter((a) => a.status === "Present").length;
  const attendanceRate = db.attendance.length
    ? ((present / db.attendance.length) * 100).toFixed(1)
    : "96.5";

  const unread = db.notifications.filter((n) => n.status === "Unread").length;

  return (
    <AppContext.Provider
      value={{ db, page, search, setSearch, pending, setPending, go, add, update, remove,
               saveInstitute, resetData, totals, attendanceRate, unread }}
    >
      {children}
    </AppContext.Provider>
  );
}