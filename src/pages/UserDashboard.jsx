import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/config";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

function UserDashboard() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({});

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const docRef = doc(db, "users", auth.currentUser.uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) setUserData(docSnap.data());
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#0F766E,#0B1F1A)] text-white">

      {/* HEADER */}
      <div className="bg-white/90 backdrop-blur-md shadow-lg px-8 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#0F766E]">CampusCare</h1>
          <p className="text-gray-500 text-sm">Smart Campus Issue System</p>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="font-semibold text-gray-800">{userData.name}</p>
            <p className="text-sm text-gray-500 capitalize">{userData.role}</p>
          </div>

          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#0F766E] flex items-center justify-center text-white font-bold shadow-md">
            {userData.name ? userData.name.charAt(0).toUpperCase() : "U"}
          </div>

          <button
            onClick={handleLogout}
            className="bg-[#0F766E] text-white px-4 py-2 rounded-lg hover:bg-[#0b5f59] hover:scale-105 transition-all duration-200 shadow-md"
          >
            Logout
          </button>
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="p-10">
        <h2 className="text-2xl font-semibold mb-8 text-white/90">
          Dashboard
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* CARD 1 */}
          <div
            onClick={() => navigate("/report")}
            className="relative bg-white/95 text-gray-800 p-8 rounded-2xl shadow-lg cursor-pointer group overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#F59E0B]/10 to-[#0F766E]/10 opacity-0 group-hover:opacity-100 transition"></div>

            <h3 className="text-xl font-bold mb-3 text-[#0F766E] group-hover:translate-x-1 transition">
              Report Problem
            </h3>

            <p className="text-gray-500">
              Submit a new issue quickly.
            </p>

          </div>

          {/* CARD 2 */}
          <div
            onClick={() => navigate("/complaints")}
            className="relative bg-white/95 text-gray-800 p-8 rounded-2xl shadow-lg cursor-pointer group overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F766E]/10 to-[#F59E0B]/10 opacity-0 group-hover:opacity-100 transition"></div>

            <h3 className="text-xl font-bold mb-3 text-[#F59E0B] group-hover:translate-x-1 transition">
              My Complaints
            </h3>

            <p className="text-gray-500">
              Track your issue status.
            </p>

          </div>

        </div>
      </div>

      {/* FLOATING GLOW */}
      <div className="fixed top-0 left-0 w-72 h-72 bg-[#F59E0B]/20 blur-3xl rounded-full animate-pulse"></div>

      <div className="fixed bottom-0 right-0 w-72 h-72 bg-[#0F766E]/20 blur-3xl rounded-full animate-pulse"></div>

    </div>
  );
}

export default UserDashboard;