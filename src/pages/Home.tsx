import React from 'react';
import HeroBanner from '../components/HeroBanner';
import config from '../config.json';

const Home: React.FC = () => {
  return (
    <div>
      <HeroBanner
        bg="/assets/bg-hero.jpeg"
        logo={config.school.logo}
        motto={config.school.motto}
      />
    </div>
  );
};

export default Home;
