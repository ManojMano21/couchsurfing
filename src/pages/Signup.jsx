import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Signup() {
  const navigate = useNavigate();

  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleSignup = async () => {
    if (!email || !password || !gender || !city) {
      alert("Fill all fields");
      return;
    }

    if (!agree) {
      alert("You must agree to terms");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await setDoc(doc(db, "users", res.user.uid), {
        email,
        gender,
        city,
        bio: "New traveler ✈️",
        createdAt: new Date(),
      });

      alert("Account created 🚀");

      // 🔥 FIXED REDIRECT
      navigate("/dashboard");

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-blue-600 text-white">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-10 py-4 bg-white text-black shadow">
        <h1 className="text-orange-500 text-2xl font-bold italic">
          couchsurfing
        </h1>

        <div className="flex items-center gap-6">
          <select className="border px-2 py-1 rounded">
            <option>English</option>
          </select>
          <span>How It Works</span>
          <span>Safety</span>
          <Link to="/" className="border px-4 py-1 rounded">
            Log In
          </Link>
        </div>
      </div>

      {/* HEADER */}
      <div className="text-center mt-10">
        <h1 className="text-3xl font-bold">Create account</h1>
        <p className="mt-2 px-4">
          This information helps us fill out your profile so the Couchsurfing community can get to know you.
        </p>
      </div>

      {/* CARD */}
      <div className="flex justify-center mt-10">
        <div className="bg-white text-black p-8 rounded-lg shadow w-[500px]">

          <input
            placeholder="Email *"
            className="border p-2 w-full mb-4"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password *"
            className="border p-2 w-full mb-4"
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            className="border p-2 w-full mb-4"
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Gender *</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <input
            placeholder="City *"
            className="border p-2 w-full mb-4"
            onChange={(e) => setCity(e.target.value)}
          />

          <div className="flex items-center gap-2 mb-4">
            <input
              type="checkbox"
              onChange={(e) => setAgree(e.target.checked)}
            />
            <span>I agree</span>
          </div>

          <button
            onClick={handleSignup}
            className="bg-orange-500 text-white w-full py-3 rounded"
          >
            Create account
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center mt-10">
        Already a member?{" "}
        <Link to="/" className="underline">
          Log In
        </Link>
      </div>
    </div>
  );
}