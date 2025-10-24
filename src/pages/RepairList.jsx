import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const sampleRepairs = [
  {id: 1, title: 'Battery Replacement', price: '$49'},
  {id: 2, title: 'Screen Repair', price: '$89'},
  {id: 3, title: 'Camera Fix', price: '$59'},
];

export default function RepairList() {
  return (
    <div className="page page-repairs">
      <Header />
      <main className="container">
        <h2>Available Repairs</h2>
        <ul className="repair-list">
          {sampleRepairs.map(r => (
            <li key={r.id} className="repair-item">
              <strong>{r.title}</strong> <span>{r.price}</span>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
