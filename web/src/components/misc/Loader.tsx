import React, { useState } from 'react';

const Loader: React.FC = () => {
  const [fastSpin, setFastSpin] = useState(false);

  return (
    <div
      className={`loader-wrapper ${fastSpin ? 'fast' : ''}`}
      onClick={() => setFastSpin(prev => !prev)}
    >
      <div className="loader"></div>
      <div className="loader-section section-left"></div>
      <div className="loader-section section-right"></div>
    </div>
  );
};

export default Loader;
