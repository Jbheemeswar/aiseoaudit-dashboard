import React from 'react';
import { SettingsProvider } from './context/SettingsContext';
import SettingsForm from './components/SettingsForm/SettingsForm';
import './App.css';

function App() {
  return (
    <SettingsProvider>
      <main className="app">
        <SettingsForm />
      </main>
    </SettingsProvider>
  );
}

export default App;
