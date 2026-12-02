import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";
import { useApp } from "../../context/AppContext.jsx";
import img from "../../assets/images";

export default function InstituteDetails() {
  const { db, go } = useApp();
  const i = db.institute;

  return (
    <div className="card details">
      <div className="card-head">
        <h3 className="small-title">Institute Details</h3>
        <button className="link" onClick={() => go("Settings")}>View Profile <ArrowRight size={15} /></button>
      </div>

      <div className="details-body">
        <img src={img.details} alt={i.name} />
        <div className="details-info">
          <h4>{i.name} <span className="verified">Verified</span></h4>
          <p><MapPin size={15} /> {i.location}</p>
          <p><Mail size={15} /> {i.email}</p>
          <p><Phone size={15} /> {i.phone}</p>
        </div>
      </div>

      <div className="plan-strip">
        <div><small>Plan</small><strong>{i.plan}</strong></div>
        <div><small>Next Billing</small><strong>{i.nextBilling}</strong></div>
        <div><small>Students</small><strong>{i.billingStudents}</strong></div>
      </div>
    </div>
  );
}