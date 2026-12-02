import Hero from "../dashboard/Hero.jsx";
import StatCards from "../dashboard/StatCards.jsx";
import AcademicOverview from "../dashboard/AcademicOverview.jsx";
import RecentActivities from "../dashboard/RecentActivities.jsx";
import InstituteDetails from "../dashboard/InstituteDetails.jsx";
import QuickAccess from "../dashboard/QuickAccess.jsx";
import UpcomingEvents from "../dashboard/UpcomingEvents.jsx";

export default function Dashboard() {
  return (
    <>
      <Hero />
      <StatCards />
      <div className="row2">
        <AcademicOverview />
        <RecentActivities />
      </div>
      <div className="row3">
        <InstituteDetails />
        <QuickAccess />
        <UpcomingEvents />
      </div>
    </>
  );
}