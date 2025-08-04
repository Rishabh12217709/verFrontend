// frontend/src/pages/Dashboard.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import JournalCard from '../components/JournalCard';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [journals, setJournals] = useState([]);
  const navigate = useNavigate();

  const fetchJournals = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/journals", {
        headers: { Authorization: localStorage.getItem("token") }
      });
      setJournals(res.data);
    } catch (err) {
      alert("Please login");
      navigate("/login");
    }
  };

  const deleteJournal = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/journals/${id}`, {
        headers: { Authorization: localStorage.getItem("token") }
      });
      setJournals(journals.filter(j => j._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  return (
    <div>
      <h2>Your Journals</h2>
      {journals.length === 0 ? (
        <p>No journals found.</p>
      ) : (
        journals.map(journal => (
          <JournalCard key={journal._id} journal={journal} onDelete={deleteJournal} />
        ))
      )}
    </div>
  );
};

export default Dashboard;
