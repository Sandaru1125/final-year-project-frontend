import React from 'react';

export default function Loader() {
  return (
    <div className="loader" aria-label="loading">
      <svg width="36" height="36" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
        <circle cx="25" cy="25" r="20" stroke="#ddd" strokeWidth="5" fill="none" />
        <path d="M45 25a20 20 0 0 0-20-20" stroke="#333" strokeWidth="5" strokeLinecap="round" fill="none">
          <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}
