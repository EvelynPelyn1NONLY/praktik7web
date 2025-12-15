// File: src/App.jsx
import React from 'react';
import './App.css';
import BasicFetchingDemo from './components/BasicFetchingDemo.jsx'; 
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo.jsx'; 
import CRUDOperationsDemo from './components/CRUDOperationsDemo.jsx'; 

function App() {
  return (
    <div className="App">
      <h1>Praktik Data Fetching - Pertemuan 7</h1>
      <p>Integrasi React dengan RESTful API</p>

      {/* Menampilkan komponen Basic Data Fetching */}
      <BasicFetchingDemo />
      
      {/* Menampilkan komponen Advanced Data Fetching */}
      <AdvancedFetchingDemo />
      
      {/* Menampilkan komponen CRUD Operations */}
      <CRUDOperationsDemo />
    </div>
  );
}

export default App;