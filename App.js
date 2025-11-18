import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import SendDocuments from './components/SendDocuments';
import ReceiveDocuments from './components/ReceiveDocuments';
import TrackDocuments from './components/TrackDocuments';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/login" 
            element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/dashboard" 
            element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/send" 
            element={user ? <SendDocuments user={user} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/receive" 
            element={user ? <ReceiveDocuments user={user} /> : <Navigate to="/login" />} 
          />
          <Route path="/track" element={<TrackDocuments />} />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;