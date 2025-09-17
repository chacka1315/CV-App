import { useState } from 'react';
import './App.css';
import GeneralInformation from './components/generalInfos';
function App() {
  const [modalIsOpen, setModalisOpen] = useState(false);
  return (
    <div className="container">
      <div
        className={modalIsOpen ? 'showBackdrop backdrop' : 'hideBackdrop'}
      ></div>
      <div className="CVsections">
        <GeneralInformation
          isOpen={modalIsOpen}
          toggleModal={() => setModalisOpen(!modalIsOpen)}
        />
      </div>
    </div>
  );
}

export default App;
