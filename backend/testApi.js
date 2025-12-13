// testApi.js
import fetch from "node-fetch";

const BASE_URL = "http://localhost:5000";

async function testAPI() {
  console.log("=== TEST USERS ===");

  // --- CREATE USER ---
  const newUser = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Alice",
      email: "alice@test.com",
      password: "123"
    })
  }).then(res => res.json());

  console.log("Utilisateur ajouté :", newUser);

  // --- GET USERS ---
  const users = await fetch(`${BASE_URL}/users`).then(res => res.json());
  console.log("Liste des utilisateurs :", users);



  console.log("\n=== TEST EQUIPMENT ===");

  // --- CREATE EQUIPMENT ---
  const newEquipment = await fetch(`${BASE_URL}/equipment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Vélo elliptique",
      status: "available"
    })
  }).then(res => res.json());

  console.log("Équipement ajouté :", newEquipment);

  // --- GET EQUIPMENT ---
  const equipment = await fetch(`${BASE_URL}/equipment`).then(res => res.json());
  console.log("Liste des équipements :", equipment);



  console.log("\n=== TEST RESERVATIONS ===");

  // --- CREATE RESERVATION ---
  const newReservation = await fetch(`${BASE_URL}/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: newUser.id,
      equipmentId: newEquipment.id
    })
  }).then(res => res.json());

  console.log("Réservation ajoutée :", newReservation);

  // --- GET RESERVATIONS ---
  const reservations = await fetch(`${BASE_URL}/reservations`).then(res => res.json());
  console.log("Liste des réservations :", reservations);
}

testAPI();
