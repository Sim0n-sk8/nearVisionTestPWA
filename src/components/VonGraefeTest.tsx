import React, { useState } from 'react';

interface VonGraefeTestProps {
  ppm: number;
}

const VonGraefeTest: React.FC<VonGraefeTestProps> = ({ ppm }) => {
  const [alignment, setAlignment] = useState(0); // In prism diopters
  const [isRowTest, setIsRowTest] = useState(false);

  const targetSizeInMm = 5; // A reasonable size for the target
  const targetSizeInPixels = targetSizeInMm * ppm;

  const handleAlignmentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAlignment(parseFloat(event.target.value));
  };

  const prismDioptersToPixels = (diopters: number) => {
    // At 40cm, 1 prism diopter is a deviation of 4mm
    const deviationInMm = 4 * diopters;
    return deviationInMm * ppm;
  };

  return (
    <div>
      <h2>Von Graefe Test</h2>
      <button onClick={() => setIsRowTest(!isRowTest)}>
        {isRowTest ? 'Switch to Column Test' : 'Switch to Row Test'}
      </button>
      <div style={{ position: 'relative', height: '200px', width: '100%' }}>
        {/* Stationary Target (e.g., for the left eye) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: `${targetSizeInPixels}px`,
            height: `${targetSizeInPixels}px`,
            backgroundColor: 'red',
            borderRadius: '50%',
          }}
        />
        {/* Movable Target (e.g., for the right eye) */}
        <div
          style={{
            position: 'absolute',
            left: isRowTest ? `calc(50% + ${prismDioptersToPixels(alignment)}px)` : '50%',
            top: isRowTest ? '50%' : `calc(50% + ${prismDioptersToPixels(alignment)}px)`,
            transform: 'translate(-50%, -50%)',
            width: `${targetSizeInPixels}px`,
            height: `${targetSizeInPixels}px`,
            backgroundColor: 'green',
            borderRadius: '50%',
          }}
        />
      </div>
      <div>
        <input
          type="range"
          min="-10"
          max="10"
          step="0.5"
          value={alignment}
          onChange={handleAlignmentChange}
        />
        <p>Alignment: {alignment} Prism Diopters</p>
      </div>
    </div>
  );
};

export default VonGraefeTest;
