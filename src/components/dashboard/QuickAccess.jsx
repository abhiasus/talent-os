import { Zap, UserPlus, Users, BarChart3, FileText, CreditCard, Bell } from "lucide-react";
import { useApp } from "../../context/AppContext.jsx";

export default function QuickAccess() {
  const { go } = useApp();

  // [label, icon, page to open, open the Add form?]
  const buttons = [
    ["Add Student", UserPlus, "Students", true],
    ["Manage Batches", Users, "Batches", false],
    ["View Reports", BarChart3, "Reports", false],
    ["Create Exam", FileText, "Examinations", true],
    ["Manage Fees", CreditCard, "Fees & Billing", false],
    ["Notifications", Bell, "Notifications", false],
  ];

  return (
    <div className="card quick">
      <div className="card-head">
        <h3 className="small-title"><Zap size={22} color="#f59e0b" fill="#f59e0b" /> Quick Access</h3>
      </div>
      <div className="quick-grid">
        {buttons.map(([label, Icon, target, form]) => (
          <button key={label} onClick={() => go(target, form)}>
            <Icon size={22} color="#2b6cf6" strokeWidth={2} />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}