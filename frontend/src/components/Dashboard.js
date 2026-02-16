import Card from "./Card";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
 
console.log("DASHBOARD LOADED");
 
export default function Dashboard() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />
 
      {/* Main content */}
      <div className="flex-1 ml-60 pt-24 p-6 bg-gray-50 min-h-screen overflow-y-auto">
        <Topbar />
 
        {/* Greeting card */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold">Wrap Up with Excellence! 🌟</h2>
          <p className="text-gray-500">
            Give the day your best finish. Your efforts are outstanding!
          </p>
        </div>
 
        {/* Recent Apps */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h3 className="font-semibold mb-4">Recent Apps</h3>
          <div className="grid grid-cols-7 gap-6 text-center">
            {["Journeys", "Task Box", "Profile", "Time", "Vibe", "Recruitment", "Helpdesk"].map(
              (item) => (
                <div key={item} className="text-sm text-gray-600">
                  <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-2" />
                  {item}
                </div>
              )
            )}
          </div>
        </div>
 
        {/* Cards */}
        <div className="grid grid-cols-3 gap-6">
          <Card title="Recommendations for You">
            Refer your best connections and explore open jobs.
          </Card>
 
          <Card title="Requests">
            Apply Leave • Request Letter • Raise Helpdesk Issue
          </Card>
 
          <Card title="Events">
            Leave • Birthdays • Anniversaries
          </Card>
        </div>
      </div>
    </div>
  );
}
 
 