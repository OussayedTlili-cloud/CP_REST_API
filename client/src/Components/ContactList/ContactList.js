import React from 'react';
import ContactCard from '../ContactCard/ContactCard';

const ContactList = ({ contacts }) => {
  if (!contacts || contacts.length === 0) {
    return (
      <div className="alert alert-info text-center">
        <i className="fas fa-info-circle me-2"></i>
        No contacts found. Click "Add Contact" to create one.
      </div>
    );
  }

  return (
    <div className="row">
      {contacts.map(contact => (
        <div key={contact._id} className="col-md-4 mb-3">
          <ContactCard contact={contact} />
        </div>
      ))}
    </div>
  );
};

export default ContactList;