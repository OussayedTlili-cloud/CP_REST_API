import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addContact } from '../../JS/Actions/contact';

const Add = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const { name, email, phone } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async e => {
    e.preventDefault();
    if (name && email && phone) {
      await dispatch(addContact(formData));
      // Réinitialiser le formulaire
      setFormData({
        name: '',
        email: '',
        phone: ''
      });
      
      // Fermer la modal avec Bootstrap
      const modalElement = document.getElementById('addContactModal');
      const modal = window.bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      } else {
        // Si l'instance n'existe pas, la créer et la cacher
        const newModal = new window.bootstrap.Modal(modalElement);
        newModal.hide();
      }
    }
  };

  return (
    <div>
      {/* Button trigger modal */}
      <button 
        type="button" 
        className="btn btn-primary" 
        data-bs-toggle="modal" 
        data-bs-target="#addContactModal"
      >
        <i className="fas fa-plus me-2"></i>
        Add Contact
      </button>

      {/* Modal */}
      <div 
        className="modal fade" 
        id="addContactModal" 
        tabIndex="-1" 
        aria-labelledby="addContactModalLabel" 
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addContactModalLabel">
                <i className="fas fa-user-plus me-2"></i>
                Add New Contact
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
                  Save Contact
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Add;