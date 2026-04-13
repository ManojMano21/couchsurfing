import { useEffect, useState } from "react";
import { auth, db } from "../lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [bio, setBio] = useState("");
  const [city, setCity] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/");
        return;
      }

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setUserData(data);
        setBio(data.bio || "");
        setCity(data.city || "");
      }
    });

    return () => unsubscribe();
  }, []);

  // 🔥 UPDATE PROFILE
  const handleUpdate = async () => {
    const user = auth.currentUser;

    await updateDoc(doc(db, "users", user.uid), {
      bio,
      city,
    });

    alert("Profile updated ✅");
  };

  // 🔥 LOGOUT
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  if (!userData) {
    return <h1 className="p-10 text-xl">Loading...</h1>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-8 rounded shadow w-[500px]">

        <h1 className="text-2xl font-bold mb-6">My Profile</h1>

        {/* EMAIL */}
        <p className="mb-2">
          <strong>Email:</strong> {userData.email}
        </p>

        {/* GENDER */}
        <p className="mb-4">
          <strong>Gender:</strong> {userData.gender}
        </p>

        {/* CITY EDIT */}
        <label className="block font-semibold mb-1">City</label>
        <input
          className="border p-2 w-full mb-4"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        {/* BIO EDIT */}
        <label className="block font-semibold mb-1">Bio</label>
        <textarea
          className="border p-2 w-full mb-4"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        {/* BUTTONS */}
        <div className="flex gap-4">
          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Save
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Back
          </button>
        </div>

      </div>
    </div>
  );
}