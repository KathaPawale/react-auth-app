import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

function TTLBadge() {
  const stored = localStorage.getItem("auth_user");
  if (!stored) return null;
  const { expiresAt } = JSON.parse(stored);
  const hoursLeft = Math.max(0, ((expiresAt - Date.now()) / 1000 / 60 / 60)).toFixed(1);
  return (
    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full font-mono">
      TTL: {hoursLeft}h remaining
    </span>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    localStorage.removeItem("auth_user");
    await signOut(auth);
    navigate("/");
  };

  const storedRaw = localStorage.getItem("auth_user");
  const storedData = storedRaw ? JSON.parse(storedRaw) : null;

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-8">
      {/* Header */}
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {user?.photo ? (
              <img src={user.photo} alt="avatar" className="w-10 h-10 rounded-full border-2 border-purple-500" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                {user?.name?.[0] ?? "U"}
              </div>
            )}
            <div>
              <p className="text-white font-semibold leading-tight">{user?.name}</p>
              <p className="text-slate-400 text-sm">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <TTLBadge />
            <button
              onClick={handleLogout}
              className="text-sm bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white border border-slate-700 hover:border-red-600 px-4 py-2 rounded-lg transition-all duration-150 font-medium"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Main card */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-sm font-medium">Session active</span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-2">Dashboard</h2>
          <p className="text-slate-400 text-sm mt-1">
            You're logged in. Session will auto-clear after 24 hours.
          </p>
        </div>

        {/* LocalStorage inspector */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
            </svg>
            <h3 className="text-slate-200 font-semibold text-sm uppercase tracking-wider">localStorage · auth_user</h3>
          </div>
          {storedData ? (
            <pre className="text-xs text-green-300 bg-slate-900 rounded-xl p-4 overflow-auto font-mono leading-relaxed">
{JSON.stringify(storedData, null, 2)}
            </pre>
          ) : (
            <p className="text-slate-500 text-sm font-mono">No data in localStorage</p>
          )}
          <p className="text-slate-500 text-xs mt-3 font-mono">
            Expires: {storedData ? new Date(storedData.expiresAt).toLocaleString() : "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
