import { useState } from 'react';
import './App.css';
import GeneralInformation from './components/GeneralInfos';
import Curriculum from './components/Curriculum';
import PraticalExp from './components/PraticalExp';
function App() {
  const [openedModalId, setOpenedModalId] = useState(0);
  const body = document.querySelector('body') as HTMLBodyElement;
  if (openedModalId !== 0) {
    body.classList.add('resetBodyStyle');
  } else {
    body.classList.remove('resetBodyStyle');
  }

  return (
    <div
      className={openedModalId === 0 ? 'container' : ' container modalOpened'}
    >
      <div
        className={
          openedModalId !== 0 ? 'showBackdrop backdrop' : 'hideBackdrop'
        }
      ></div>
      <div className="CVsections">
        <GeneralInformation
          isOpen={openedModalId === 1}
          anotherModalIsOpen={openedModalId !== 0}
          openModal={() => setOpenedModalId(1)}
          closeModal={() => setOpenedModalId(0)}
        />
        <Curriculum
          isOpen={openedModalId === 2}
          anotherModalIsOpen={openedModalId !== 0}
          openModal={() => setOpenedModalId(2)}
          closeModal={() => setOpenedModalId(0)}
        />

        <PraticalExp
          isOpen={openedModalId === 3}
          anotherModalIsOpen={openedModalId !== 0}
          openModal={() => setOpenedModalId(3)}
          closeModal={() => setOpenedModalId(0)}
        />
      </div>
    </div>
  );
}

export default App;
