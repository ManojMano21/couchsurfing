import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="bg-white shadow px-6 py-3 flex items-center justify-between">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-6">

        {/* LOGO */}
        <h1 className="text-orange-500 text-xl font-bold italic cursor-pointer"
            onClick={() => navigate("/dashboard")}>
          couchsurfing
        </h1>

        {/* EXPLORE */}
        <button className="text-gray-700 font-medium">
          Explore ▼
        </button>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Where are you going?"
          className="border px-4 py-2 rounded w-80 focus:outline-none"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6 text-gray-600">

        <span className="cursor-pointer hover:text-green-500">✔ Verify</span>

        <span
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer hover:text-orange-500"
        >
          Dashboard
        </span>

        {/* 🔥 ADDED ONLY THESE 2 */}
        <span
          onClick={() => navigate("/how-it-works")}
          className="cursor-pointer hover:text-blue-500"
        >
          How It Works
        </span>

        <span
          onClick={() => navigate("/safety")}
          className="cursor-pointer hover:text-blue-500"
        >
          Safety
        </span>

        {/* EXISTING ITEMS (UNCHANGED) */}
        <span className="cursor-pointer">Groups</span>
        <span className="cursor-pointer">Events</span>
        <span className="cursor-pointer">Inbox</span>

        <span
          onClick={() => navigate("/profile")}
          className="cursor-pointer"
        >
          Profile
        </span>

        <span className="cursor-pointer">Settings</span>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}