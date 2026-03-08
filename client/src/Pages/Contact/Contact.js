import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getContacts } from '../../JS/Actions/contact';
import ContactList from '../../Components/ContactList/ContactList';
import Add from '../../Components/Add/Add';

const Contact = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contact.contacts);
  const loading = useSelector(state => state.contact.loading);

  useEffect(() => {
    dispatch(getContacts());
  }, [dispatch]);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>
          <i className="fas fa-address-book me-3"></i>
          Contact List
        </h1>
        <Add />
      </div>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <ContactList contacts={contacts} />
      )}
    </div>
  );
};

export default Contact;