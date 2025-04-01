import EnhancedDashboard from "./EnhancedDashboard";

function Home() {
  return (
    <div className="w-screen h-screen bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black overflow-x-hidden overflow-y-auto">
      <EnhancedDashboard />
    </div>
  );
}

export default Home;
