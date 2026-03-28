import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  return (
    <nav>
      <Link to="/">Uprofile</Link>
      <ul>
        <li><Link to="/docs">Docs</Link></li>
        <li><Link to="/api-reference">API</Link></li>
        <li><Link to="/sdk">SDK</Link></li>
        <li><Link to="/cli">CLI</Link></li>
      </ul>
    </nav>
  );
};
