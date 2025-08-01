import { useEffect, useState } from "react";
import { fetchClubs } from "../api/clubApi";

const ClubsList = () => {
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    const getClubs = async () => {
      try {
        const res = await fetchClubs();
        setClubs(res.data);
      } catch (err) {
        console.error("Error fetching clubs:", err);
      }
    };

    getClubs();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">📚 Clubs List</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clubs.map((club) => (
          <div
            key={club._id}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold mb-2">{club.name}</h3>
            <p className="text-sm text-gray-600 mb-1">
              Club Code: <span className="font-mono">{club.clubCode}</span>
            </p>
            <div className="mt-2">
              <p className="text-sm font-medium text-gray-700">Genres:</p>
              <ul className="list-disc list-inside text-gray-600">
                {club.genre.map((g) => (
                  <li key={g._id}>{g.name}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClubsList;
