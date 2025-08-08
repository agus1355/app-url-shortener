import React from 'react';
import './NotFoundPage.css';

const NotFoundPage: React.FC = () => {
  return (
    <div className="notfound-container">
      <h1 className="notfound-title">404</h1>
      <p className="notfound-message">
        Sorry, the page you are looking for does not exist.
      </p>
      <a href="/" className="notfound-link">
        Go back home
      </a>
    </div>
  );
};

export default NotFoundPage;