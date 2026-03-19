import AdminDashboard from "@/components/admin/AdminDashboard"
import UserDashboard from "@/components/user/UserDashboard"
import { Toaster } from "sonner";

function App() {
  const queryParams = new URLSearchParams(window.location.search);
  const userType = queryParams.get('type');

  return (
    <div className="min-h-screen bg-zinc-950">

      {userType === 'admin' ? (
        <AdminDashboard />
      ) : (
        <UserDashboard />
      )}

      <Toaster />
    </div>
  )
}

export default App