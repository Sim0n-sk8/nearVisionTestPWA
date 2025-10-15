import React from 'react';

interface AmslerGridProps {
  ppm: number;
}

const AmslerGrid: React.FC<AmslerGridProps> = ({ ppm }) => {
  const gridSizeInMm = 100; // 10cm
  const gridSizeInPixels = gridSizeInMm * ppm;
  const lineSpacingInMm = 5;
  const lineSpacingInPixels = lineSpacingInMm * ppm;
  const numLines = gridSizeInMm / lineSpacingInMm;

  const renderLines = () => {
    const lines = [];
    // Horizontal lines
    for (let i = 0; i <= numLines; i++) {
      const position = i * lineSpacingInPixels;
      lines.push(
        <div
          key={`h-${i}`}
          style={{
            position: 'absolute',
            top: `${position}px`,
            left: 0,
            width: `${gridSizeInPixels}px`,
            height: '1px',
            backgroundColor: 'black',
          }}
        />
      );
    }
    // Vertical lines
    for (let i = 0; i <= numLines; i++) {
      const position = i * lineSpacingInPixels;
      lines.push(
        <div
          key={`v-${i}`}
          style={{
            position: 'absolute',
            top: 0,
            left: `${position}px`,
            width: '1px',
            height: `${gridSizeInPixels}px`,
            backgroundColor: 'black',
          }}
        />
      );
    }
    return lines;
  };

  return (
    <div>
      <h2>Amsler Grid</h2>
      <div
        style={{
          position: 'relative',
          width: `${gridSizeInPixels}px`,
          height: `${gridSizeInPixels}px`,
          border: '1px solid black',
        }}
      >
        {renderLines()}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '10px',
            height: '10px',
            backgroundColor: 'black',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>
    </div>
  );
};

export default AmslerGrid;
