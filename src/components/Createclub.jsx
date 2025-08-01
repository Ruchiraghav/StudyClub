import { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CreateClub() {
  const [genres, setGenres] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const token = localStorage.getItem("token");
        console.log("token", token);
        if (!token) {
          console.warn("Token not found in localStorage");
          return;
        }

        const response = await axios.get("http://localhost:5000/api/genres", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        });

        console.log("Genres fetched:", response.data.genres);
        setGenres(response.data.genres); // <- Make sure you're accessing `.genres` here
      } catch (error) {
        console.error("Genre fetch error:", error);
        toast.error("Failed to fetch genres");
      }
    };

    fetchGenres();
  }, []);

  const handleCheckboxChange = (genreId) => {
    if (selectedGenres.includes(genreId)) {
      setSelectedGenres(selectedGenres.filter((id) => id !== genreId));
    } else {
      setSelectedGenres([...selectedGenres, genreId]);
    }
  };

  const handleCreateClub = async () => {
    if (selectedGenres.length === 0) {
      toast.warn("Please select at least one genre.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        // The fix is here: using the full URL to the backend server
        "http://localhost:5000/api/clubs",
        { name, genre: selectedGenres },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success("Club created!");
      setName("");
      setSelectedGenres([]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Error creating club.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200 p-4">
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-indigo-700 mb-4">
          Create a New Club
        </h2>

        <input
          type="text"
          placeholder="Club Name (optional)"
          className="w-full mb-4 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="mb-4">
          <p className="font-medium mb-2">Select Genres:</p>
          <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
            {genres.map((genre) => (
              <label key={genre._id} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={genre._id}
                  checked={selectedGenres.includes(genre._id)}
                  onChange={() => handleCheckboxChange(genre._id)}
                  className="accent-indigo-500"
                />
                <span>{genre.name}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={handleCreateClub}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition duration-300"
        >
          {loading ? "Creating..." : "Create Club"}
        </button>

        <ToastContainer position="top-center" />
      </div>
    </div>
  );
}

export default CreateClub;
