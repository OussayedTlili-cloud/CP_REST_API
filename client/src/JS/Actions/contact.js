import axios from 'axios';
import { 
  GET_CONTACTS, 
  GET_CONTACT, 
  ADD_CONTACT, 
  DELETE_CONTACT, 
  EDIT_CONTACT,
  CONTACT_ERROR 
} from '../ActionsTypes/contact';

// Get all contacts
export const getContacts = () => async dispatch => {
  try {
    const res = await axios.get('http://localhost:6600/api/contact');
    dispatch({
      type: GET_CONTACTS,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: CONTACT_ERROR,
      payload: { msg: err.response?.statusText, status: err.response?.status }
    });
  }
};

// Add contact
export const addContact = (formData) => async dispatch => {
  try {
    const res = await axios.post('http://localhost:6600/api/contact', formData);
    dispatch({
      type: ADD_CONTACT,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: CONTACT_ERROR,
      payload: { msg: err.response?.statusText, status: err.response?.status }
    });
  }
};

// Delete contact
export const deleteContact = (id) => async dispatch => {
  try {
    await axios.delete(`http://localhost:6600/api/contact/${id}`);
    dispatch({
      type: DELETE_CONTACT,
      payload: id
    });
  } catch (err) {
    dispatch({
      type: CONTACT_ERROR,
      payload: { msg: err.response?.statusText, status: err.response?.status }
    });
  }
};

// Update contact
export const updateContact = (id, formData) => async dispatch => {
  try {
    const res = await axios.put(`http://localhost:6600/api/contact/${id}`, formData);
    dispatch({
      type: EDIT_CONTACT,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: CONTACT_ERROR,
      payload: { msg: err.response?.statusText, status: err.response?.status }
    });
  }
};