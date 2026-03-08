import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../JS/Actions/contact';
import Edit from '../Edit/Edit';

const ContactCard = ({ contact }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      dispatch(deleteContact(contact._id));
    }
  };

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="card-title mb-1">{contact.name}</h5>
            <p className="card-text text-muted small mb-1">
              <i className="fas fa-envelope me-2"></i>
              {contact.email}
            </p>
            <p className="card-text text-muted small">
              <i className="fas fa-phone me-2"></i>
              {contact.phone}
            </p>
          </div>
          <div>
            <span className="badge bg-primary bg-opacity-10 text-primary p-2">
              <i className="fas fa-user"></i>
            </span>
          </div>
        </div>
      </div>
      <div className="card-footer bg-transparent border-top-0 d-flex justify-content-end gap-2">
        <Edit contact={contact} />
        <button 
          className="btn btn-outline-danger btn-sm" 
          onClick={handleDelete}
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default ContactCard;