import { useState } from 'react';
import CalibrationScreen from './components/CalibrationScreen';
import VAChart from './components/VAChart';
import VonGraefeTest from './components/VonGraefeTest';
import AmslerGrid from './components/AmslerGrid';
import './App.css';

type Test = 'VA' | 'VON_GRAEFE' | 'AMSLER';

function App() {
  const [ppm, setPpm] = useState<number | null>(null);
  const [currentTest, setCurrentTest] = useState<Test>('VA');

  const handleCalibrate = (newPpm: number) => {
    setPpm(newPpm);
  };

  const renderTest = () => {
    if (ppm === null) return null;

    switch (currentTest) {
      case 'VA':
        return <VAChart ppm={ppm} />;
      case 'VON_GRAEFE':
        return <VonGraefeTest ppm={ppm} />;
      case 'AMSLER':
        return <AmslerGrid ppm={ppm} />;
      default:
        return null;
    }
  };

  return (
    <div className="App">
      {ppm === null ? (
        <CalibrationScreen onCalibrate={handleCalibrate} />
      ) : (
        <div>
          <nav>
            <button onClick={() => setCurrentTest('VA')}>VA Chart</button>
            <button onClick={() => setCurrentTest('VON_GRAEFE')}>Von Graefe Test</button>
            <button onClick={() => setCurrentTest('AMSLER')}>Amsler Grid</button>
          </nav>
          {renderTest()}
        </div>
      )}
    </div>
  );
}

export default App;
