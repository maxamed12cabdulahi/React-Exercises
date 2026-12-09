
import { useState } from 'react';

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => setIsOn(!isOn);

  return (
    <div>
      <p>The Button is {isOn ? 'ON' : 'OFF'}</p>
      <button onClick={toggle}>{isOn ? 'Turn OFF' : 'Turn ON'}</button>
    </div>
  );
};

export default ToggleButton;