import React from 'react';
import Navbar from './components/Navbar';

function Navbar() {
  return (
    <nav style={{ padding: '10px', background: '#333', color: '#fff' }}>
      <h2>Mon App</h2>
      <ul style={{ listStyle: 'none', display: 'flex', gap: '15px' }}>
        <li>Accueil</li>
        <li>Utilisateurs</li>
        <li>Équipements</li>
        <li>Réservations</li>
      </ul>
    </nav>
  );
}

export default Navbar;
