import React from 'react';
import { SettingsProvider } from './context/SettingsContext';
import SettingsForm from './components/SettingsForm';
import './App.css';

function App() {
  return (
    <SettingsProvider>
      <div className="app">
        <SettingsForm />
      </div>
    </SettingsProvider>
  );
}

export default App;
