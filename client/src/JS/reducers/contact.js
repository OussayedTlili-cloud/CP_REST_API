import { 
  GET_CONTACTS, 
  GET_CONTACT, 
  ADD_CONTACT, 
  DELETE_CONTACT, 
  EDIT_CONTACT, // Changé de UPDATE_CONTACT à EDIT_CONTACT
  CONTACT_ERROR 
} from '../ActionsTypes/contact';

const initialState = {
  contacts: [],
  contact: null,
  loading: true,
  error: {}
};

const contactReducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_CONTACTS:
      return {
        ...state,
        contacts: payload,
        loading: false
      };
    case GET_CONTACT:
      return {
        ...state,
        contact: payload,
        loading: false
      };
    case ADD_CONTACT:
      return {
        ...state,
        contacts: [payload, ...state.contacts],
        loading: false
      };
    case EDIT_CONTACT: // Changé de UPDATE_CONTACT à EDIT_CONTACT
      return {
        ...state,
        contacts: state.contacts.map(contact => 
          contact._id === payload._id ? payload : contact
        ),
        loading: false
      };
    case DELETE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.filter(contact => contact._id !== payload),
        loading: false
      };
    case CONTACT_ERROR:
      return {
        ...state,
        error: payload,
        loading: false
      };
    default:
      return state;
  }
};

export default contactReducer;