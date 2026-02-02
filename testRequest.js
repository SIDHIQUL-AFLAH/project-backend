// testRequest.js
const makeReservation = async () => {
  try {
    const response = await fetch("http://localhost:5001/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Backend Master",
        phone: "555-1234",
        guests: 3,
        date: "2026-05-20",
        time: "18:30"
      }),
    });

    const data = await response.json();
    console.log("Response Status:", response.status);
    console.log("Server Data:", data);
  } catch (error) {
    console.error("Error:", error);
  }
};

makeReservation();