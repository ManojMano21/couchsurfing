import { useEffect, useState } from "react";
import { db, auth } from "../lib/firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { sendEmailVerification } from "firebase/auth";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [currentUserData, setCurrentUserData] = useState(null);
  const navigate = useNavigate();

  // 🔥 FETCH ALL USERS
  useEffect(() => {
    const fetchUsers = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(data);
    };

    fetchUsers();
  }, []);

  // 🔥 SAFE AUTH LISTENER (FIXED - IMPORTANT FOR VERCEL)
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate("/");
        return;
      }

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setCurrentUserData(docSnap.data());
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  // 🔥 LOGOUT
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-1/4 bg-white p-6 shadow flex flex-col justify-between">

        <div>
          <h2 className="text-xl font-bold mb-2">My Profile</h2>

          {currentUserData && (
            <>
              <p className="text-gray-600">{currentUserData.email}</p>
              <p className="text-gray-500 text-sm">{currentUserData.city}</p>
            </>
          )}

          <button
            onClick={async () => {
              if (auth.currentUser) {
                await sendEmailVerification(auth.currentUser);
                alert("Verification email sent 📩");
              }
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Confirm
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded w-full"
          >
            View Profile
          </button>

          <div className="mt-6">
            <button className="bg-blue-600 text-white px-4 py-2 w-full rounded">
              Connect Facebook
            </button>
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded mt-6"
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8">

        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        {/* VERIFY */}
        <div className="bg-white p-4 rounded shadow mb-6 flex justify-between items-center">
          <div>
            <h3 className="font-semibold">Confirm My Email</h3>
            <p className="text-sm text-gray-500">
              Verify your account to interact
            </p>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Confirm
          </button>
        </div>

        {/* USERS */}
        <h2 className="text-xl font-bold mb-4">Travelers</h2>

        <div className="grid grid-cols-3 gap-6">
          {users.map(user => (
            <div key={user.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold">{user.email}</h3>
              <p className="text-gray-600">{user.city}</p>

              <button className="mt-3 bg-blue-500 text-white px-3 py-1 rounded">
                Connect
              </button>
            </div>
          ))}
        </div>

        {/* EVENTS */}
        <h2 className="text-xl font-bold mt-10 mb-4">Events</h2>

        <div className="bg-white p-4 rounded shadow mb-4 flex justify-between">
          <div>
            <h3 className="font-semibold">Travel Meetup Bangalore</h3>
            <p className="text-sm text-gray-500">Sat, 5 PM</p>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Join
          </button>
        </div>

        <div className="bg-white p-4 rounded shadow flex justify-between">
          <div>
            <h3 className="font-semibold">Backpackers Meetup</h3>
            <p className="text-sm text-gray-500">Sun, 6 PM</p>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Join
          </button>
        </div>

      </div>
    </div>
  );
}