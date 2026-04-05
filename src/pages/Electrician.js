import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useState } from "react";

function Electrician() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const handleBooking = async () => {
  if (!name || !address || !phone) {
    alert("Please fill all fields");
    return;
  }

  try {
    await addDoc(collection(db, "bookings"), {
      service: "Electrician",
      name,
      address,
      phone,
      createdAt: new Date()
    });

    alert("Booking Saved in Database ✅");

    setName("");
    setAddress("");
    setPhone("");

  } catch (error) {
    console.error("Error saving booking:", error);
    alert("Error saving booking ❌");
  }
};

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Electrician Service ⚡
      </h1>

      <div className="bg-white p-4 rounded-xl shadow max-w-md">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border mb-3 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Address"
          className="w-full p-2 border mb-3 rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="w-full p-2 border mb-3 rounded"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          onClick={handleBooking}
          className="bg-blue-600 text-white w-full p-2 rounded hover:bg-blue-700"
        >
          Book Now
        </button>

      </div>

    </div>
  );
}

export default Electrician;