import { createStore, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk'; // Changé de { thunk } à thunk par défaut
import rootReducer from '../reducers';

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk)) // thunk directement, pas {thunk}
);

export default store;