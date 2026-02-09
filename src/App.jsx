import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MachineCard from './components/MachineCard';
import './App.css';

// Mock Machine Data
const MOCK_MACHINE = {
  name: "CNC Milling Station A-1",
  image: "https://placehold.co/600x400/png?text=CNC+Machine+01",
  counter: 1250
};

function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-container">
        <Sidebar />
        <main className="content">
          <div className="dashboard-grid">
            <MachineCard
              machineName={MOCK_MACHINE.name}
              machineImage={MOCK_MACHINE.image}
              initialCounter={MOCK_MACHINE.counter}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
