import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");

  const fetchBookings = async () => {
    const querySnapshot = await getDocs(collection(db, "bookings"));
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));
    setBookings(data);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // 🔥 DELETE FUNCTION
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "bookings", id));
    fetchBookings(); // refresh list
  };

  // 🔥 FILTER LOGIC
  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter((b) => b.service === filter);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">All Bookings 📋</h1>

      {/* 🔍 FILTER BUTTONS */}
      <div className="mb-4 space-x-2">
        <button onClick={() => setFilter("All")} className="bg-gray-300 px-3 py-1 rounded">
          All
        </button>
        <button onClick={() => setFilter("Electrician")} className="bg-yellow-400 px-3 py-1 rounded">
          Electrician
        </button>
        <button onClick={() => setFilter("Plumber")} className="bg-blue-400 px-3 py-1 rounded">
          Plumber
        </button>
      </div>

      {/* 📦 BOOKINGS LIST */}
      {filteredBookings.map((b) => (
        <div key={b.id} className="bg-white p-4 rounded-xl shadow mb-3">
          <p><b>Service:</b> {b.service}</p>
          <p><b>Name:</b> {b.name}</p>
          <p><b>Address:</b> {b.address}</p>
          <p><b>Phone:</b> {b.phone}</p>

          {/* ❌ DELETE BUTTON */}
          <button
            onClick={() => handleDelete(b.id)}
            className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Bookings;