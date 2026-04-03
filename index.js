import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Dom from './Dom';
import Event from './Event';
import Calculator from './Calculator';
import Dolist from './Dolist';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <hr/>
    <Dom/>
    <hr/>
    <Event/>
    <hr/>
    <Calculator/>
    <hr/>
    <Dolist/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
