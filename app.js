import { db } from "./firebase-config.js";
import { ref, set, push, onValue } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";

let map;
let userMarker;
const donorsRef = ref(db, "donors");

// ✅ Initialize Map
window.initMap = function() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 20.5937, lng: 78.9629 }, // India center
    zoom: 5
  });
};

// ✅ Register Donor
document.getElementById("registerBtn").addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const blood = document.getElementById("blood").value;

  if (!name || !blood) {
    alert("Please fill all details");
    return;
  }

  // Get current location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const donorData = {
        name: name,
        blood: blood,
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };

      const newDonorRef = push(donorsRef);
      set(newDonorRef, donorData);
      alert("Donor registered successfully!");
    });
  } else {
    alert("Geolocation not supported!");
  }
});

// ✅ Load Donors and Show on Map
onValue(donorsRef, (snapshot) => {
  const donors = snapshot.val();
  const donorList = document.getElementById("donor-list");
  donorList.innerHTML = "";

  if (!donors) return;

  for (const id in donors) {
    const donor = donors[id];
    const li = document.createElement("li");
    li.textContent = `${donor.name} (${donor.blood})`;
    donorList.appendChild(li);

    // Add marker
    const marker = new google.maps.Marker({
      position: { lat: donor.lat, lng: donor.lng },
      map: map,
      title: `${donor.name} - ${donor.blood}`
    });
  }
});
