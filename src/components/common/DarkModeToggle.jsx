import React, { useState, useEffect } from 'react';
import { BsSun, BsMoon } from 'react-icons/bs';
import './DarkModeToggle.css';

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode === 'true' || false;
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  return (
    <button 
      className="dark-mode-toggle" 
      onClick={toggleDarkMode}
      aria-label="Toggle Dark Mode"
    >
      <div className={`toggle-icon ${darkMode ? 'active' : ''}`}>
        {darkMode ? <BsMoon /> : <BsSun />}
      </div>
    </button>
  );
};

export default DarkModeToggle;
