const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-11-15" -> "15 Nov 2026"
export const formatDate = (d) => {
  if (!d) return "";
  const [y, m, day] = d.split("-");
  return `${Number(day)} ${MONTHS[Number(m) - 1]} ${y}`;
};

export const getDay = (d) => d.split("-")[2];
export const getMonth = (d) => MONTHS[Number(d.split("-")[1]) - 1];

// "09:00" -> "09:00 AM"
export const formatTime = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":");
  const H = Number(h);
  return `${String(H % 12 || 12).padStart(2, "0")}:${m} ${H >= 12 ? "PM" : "AM"}`;
};

// timestamp -> "5 min ago" (seed data already has text)
export const timeAgo = (t) => {
  if (typeof t === "string") return t;
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 1) return "Just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hour ago`;
  return `${Math.floor(h / 24)} day ago`;
};

export const rupees = (n) => "₹" + Number(n).toLocaleString("en-IN");