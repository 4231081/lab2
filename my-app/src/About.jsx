import { useState } from "react";

function About() {
  const [number, setNumber] = useState(null);

  const generateRandom = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <div>
      <h2>About Component</h2>
      <button onClick={generateRandom}>Generate Random Number</button>
      {number !== null && <p>Random Number: {number}</p>}
    </div>
  );
}

export default About;