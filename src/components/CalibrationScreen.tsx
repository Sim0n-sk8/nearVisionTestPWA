import React, { useState } from 'react';

interface CalibrationScreenProps {
  onCalibrate: (ppm: number) => void;
}

const CalibrationScreen: React.FC<CalibrationScreenProps> = ({ onCalibrate }) => {
  const [measuredWidth, setMeasuredWidth] = useState('');
  const referenceWidthInPixels = 500;

  const handleCalibrate = () => {
    const measuredWidthInMm = parseFloat(measuredWidth);
    if (!isNaN(measuredWidthInMm) && measuredWidthInMm > 0) {
      const ppm = referenceWidthInPixels / measuredWidthInMm;
      onCalibrate(ppm);
    } else {
      alert('Please enter a valid width in millimeters.');
    }
  };

  return (
    <div>
      <h2>Screen Calibration</h2>
      <p>Please measure the width of the black line below in millimeters and enter the value in the input field.</p>
      <div
        style={{
          width: `${referenceWidthInPixels}px`,
          height: '2px',
          backgroundColor: 'black',
          margin: '20px 0',
        }}
      />
      <input
        type="number"
        value={measuredWidth}
        onChange={(e) => setMeasuredWidth(e.target.value)}
        placeholder="Enter measured width in mm"
      />
      <button onClick={handleCalibrate}>Calibrate</button>
    </div>
  );
};

export default CalibrationScreen;
