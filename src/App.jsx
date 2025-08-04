import React from 'react';
import './App.css';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div className="App">
      <h1>Our Team</h1>
      <div className="cards-container">
        <ProfileCard
          name="James Maddison"
          title="Senior Developer"
          image="https://randomuser.me/api/portraits/men/15.jpg"
          bio="Thato has over 10 years of experience in web development and specializes in React applications."
        />
        <ProfileCard
          name="Kelly Oubre"
          title="UX Designer"
          image="https://randomuser.me/api/portraits/women/20.jpg"
          bio="Kelly creates beautiful and intuitive user interfaces with a focus on accessibility."
        />
      </div>
    </div>
  );
}

export default App;