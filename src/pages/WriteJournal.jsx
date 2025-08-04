// frontend/src/pages/WriteJournal.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const WriteJournal = () => {
  const [form, setForm] = useState({ title: '', content: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/journals", form, {
        headers: { Authorization: localStorage.getItem("token") }
      });
      navigate("/");
    } catch (err) {
      alert("Error creating journal");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Write a Journal</h2>
      <input name="title" placeholder="Title" onChange={handleChange} required />
      <textarea name="content" placeholder="Content" onChange={handleChange} required />
      <button type="submit">Save</button>
    </form>
  );
};

export default WriteJournal;
