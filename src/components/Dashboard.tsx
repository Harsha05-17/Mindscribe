import EnhancedDashboard from "./EnhancedDashboard";

export interface Note {
  id: string;
  content: string;
  createdAt: Date;
}

const Dashboard = () => <EnhancedDashboard />;

export default Dashboard;
