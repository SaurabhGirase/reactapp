import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function Home() {
  const { user } = useContext(UserContext);

  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome, {user.name}!</p>
      <p>This is a simple single-page application built with React.</p>
    </div>
  );
}

export default Home;