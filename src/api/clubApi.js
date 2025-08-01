import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true, 
});

export const fetchClubs = async () => {

  const token = localStorage.getItem("token");

  if (!token) {
    console.error("Authentication token is missing. Please log in.");

    throw new Error("No token found. Please log in.");
  }
 
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  return API.get("/clubs", config);
};
