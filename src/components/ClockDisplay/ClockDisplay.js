import React from 'react';
import './ClockDisplay.css';

export function ClockDisplay({ time }) {
  return (
    <div className="clock-display">
      {time.toLocaleTimeString()}
    </div>
  );
}

export function ClockDisplayList() {
  const [time, setTime] = React.useState(new Date());
  React.useEffect(() => {
    const intervalId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(intervalId); 
  }, []);
  return (
    <div id="ClockDisplayList">
      <ClockDisplay time={time} />
    </div>
  );
}