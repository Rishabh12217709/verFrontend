// frontend/src/components/JournalCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const JournalCard = ({ journal, onDelete }) => {
  return (
    <div style={{ border: '1px solid gray', padding: '10px', marginBottom: '10px' }}>
      <h3>{journal.title}</h3>
      <p>{journal.content}</p>
      <p><small>{new Date(journal.createdAt).toLocaleString()}</small></p>
      <Link to={`/edit/${journal._id}`}>Edit</Link>
      <button onClick={() => onDelete(journal._id)}>Delete</button>
    </div>
  );
};

export default JournalCard;
