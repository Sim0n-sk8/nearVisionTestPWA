import React from 'react';

interface VAChartProps {
  ppm: number;
}

// Standard logMAR chart values for near vision (40cm)
const logMARLevels = [
  { logMAR: 1.0, letters: 'D E F' },
  { logMAR: 0.9, letters: 'P O T E C' },
  { logMAR: 0.8, letters: 'L E F O D' },
  { logMAR: 0.7, letters: 'P C T' },
  { logMAR: 0.6, letters: 'F D P L T' },
  { logMAR: 0.5, letters: 'C E O' },
  { logMAR: 0.4, letters: 'Z O L C F' },
  { logMAR: 0.3, letters: 'T D E' },
  { logMAR: 0.2, letters: 'F P Z D E' },
  { logMAR: 0.1, letters: 'L P E D' },
  { logMAR: 0.0, letters: 'P E C F D' },
];

const VAChart: React.FC<VAChartProps> = ({ ppm }) => {
  const calculateFontSizeInPixels = (logMAR: number) => {
    // The size of a 0.0 logMAR letter at 40cm is approximately 0.582mm
    const sizeInMm = 0.582 * Math.pow(10, logMAR);
    return sizeInMm * ppm;
  };

  return (
    <div>
      <h2>Visual Acuity Chart (logMAR)</h2>
      {logMARLevels.map((level) => (
        <div key={level.logMAR} style={{ fontSize: `${calculateFontSizeInPixels(level.logMAR)}px`, margin: '10px 0' }}>
          {level.letters}
        </div>
      ))}
    </div>
  );
};

export default VAChart;
