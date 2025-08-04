// frontend/src/pages/EditJournal.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditJournal = () => {
  const [form, setForm] = useState({ title: '', content: '' });
  const navigate = useNavigate();
  const { id } = useParams();

  const fetchJournal = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/journals", {
        headers: { Authorization: localStorage.getItem("token") }
      });
      const journal = res.data.find(j => j._id === id);
      if (journal) {
        setForm({ title: journal.title, content: journal.content });
      } else {
        alert("Journal not found");
      }
    } catch (err) {
      alert("Error fetching journal");
    }
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/journals/${id}`, form, {
        headers: { Authorization: localStorage.getItem("token") }
      });
      navigate("/");
    } catch (err) {
      alert("Error updating journal");
    }
  };

  useEffect(() => {
    fetchJournal();
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Journal</h2>
      <input name="title" value={form.title} onChange={handleChange} required />
      <textarea name="content" value={form.content} onChange={handleChange} required />
      <button type="submit">Update</button>
    </form>
  );
};

export default EditJournal;
