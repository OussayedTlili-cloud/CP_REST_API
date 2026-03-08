import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateContact } from '../../JS/Actions/contact';

const Edit = ({ contact }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: contact.name || '',
    email: contact.email || '',
    phone: contact.phone || ''
  });

  const { name, email, phone } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = e => {
    e.preventDefault();
    dispatch(updateContact(contact._id, formData));
    // Fermer la modal
    const modal = document.getElementById(`editContactModal-${contact._id}`);
    const modalInstance = window.bootstrap.Modal.getInstance(modal);
    if (modalInstance) {
      modalInstance.hide();
    }
  };

  return (
    <>
      {/* Button trigger modal */}
      <button 
        type="button" 
        className="btn btn-outline-primary btn-sm" 
        data-bs-toggle="modal" 
        data-bs-target={`#editContactModal-${contact._id}`}
      >
        <i className="fas fa-edit"></i>
      </button>

      {/* Modal */}
      <div 
        className="modal fade" 
        id={`editContactModal-${contact._id}`} 
        tabIndex="-1" 
        aria-labelledby="editContactModalLabel" 
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="editContactModalLabel">
                <i className="fas fa-user-edit me-2"></i>
                Edit Contact
              </h5>
              <button 
                type="button" 
                className="btn-close" 
                data-bs-dismiss="modal" 
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={onSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={name}
                    onChange={onChange}
                    placeholder="Enter name"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={email}
                    onChange={onChange}
                    placeholder="Enter email"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">Phone</label>
                  <input
                    type="tel"
                    className="form-control"
                    id="phone"
                    name="phone"
                    value={phone}
                    onChange={onChange}
                    placeholder="Enter phone number"
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                >
                  <i className="fas fa-save me-2"></i>
                  Update Contact
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Edit;