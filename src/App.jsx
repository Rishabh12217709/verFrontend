// frontend/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import WriteJournal from './pages/WriteJournal';
import EditJournal from './pages/EditJournal';
import Navbar from './components/Navbar';
import RequireAuth from './components/RequireAuth';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/write"
          element={
            <RequireAuth>
              <WriteJournal />
            </RequireAuth>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <RequireAuth>
              <EditJournal />
            </RequireAuth>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
