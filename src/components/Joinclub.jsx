import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function JoinClub() {
  const [clubCode, setClubCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleJoin = async () => {
    if (!clubCode) {
      toast.warning("Please enter a club code");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        "/api/clubs/join",
        { clubCode },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success(response.data.message || "Joined successfully!");
      setClubCode("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to join club");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center text-indigo-700">
          Join a Club
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Enter the club code shared by your teacher to become a member.
        </p>
        <input
          type="text"
          placeholder="Enter Club Code (e.g., 3F9KDQ)"
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none mb-4"
          value={clubCode}
          onChange={(e) => setClubCode(e.target.value.toUpperCase())}
        />
        <button
          onClick={handleJoin}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-xl transition duration-300"
        >
          {loading ? "Joining..." : "Join Club"}
        </button>
        <ToastContainer position="top-center" />
      </div>
    </div>
  );
}

export default JoinClub;
