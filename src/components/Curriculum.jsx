import { useState } from 'react';
import { CloseBtn, Modal } from './GeneralInfos';
import '../styles/curriculum.css';

export default function Curriculum({
  isOpen,
  anotherModalIsOpen,
  openModal,
  closeModal,
}) {
  const experienceModel = {
    studyTitle: '',
    schoolName: '',
    studyBigin: '',
    studyEnd: '',
    id: crypto.randomUUID(),
  };
  const [curriculum, setCurriculum] = useState([]);
  const [formData, setFormData] = useState(experienceModel);
  const [onEdit, setOnEdit] = useState(null);

  const handleChange = (e) => {
    const fieldName = e.target.id;
    const value = e.target.value;
    const newFormData = { ...formData, [fieldName]: value };
    setFormData(newFormData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onEdit) setCurriculum([...curriculum, formData]);

    if (onEdit) {
      let newCurriculum = [];
      curriculum.forEach((experience) => {
        newCurriculum.push(
          experience.id === onEdit.id ? { ...formData } : experience
        );
      });
      setCurriculum(newCurriculum);
    }
    setOnEdit(null);
    closeModal();
  };

  const handleDelete = (experienceId) => {
    const newCurriculum = curriculum.filter(
      (experience) => experience.id !== experienceId
    );
    setCurriculum(newCurriculum);
  };

  const handleEdit = (experienceId) => {
    const experience = curriculum.find(
      (experience) => experience.id === experienceId
    );
    if (experience) {
      setFormData(experience);
      setOnEdit(experience);
    }
    openModal();
  };

  const handleClose = () => {
    closeModal();
  };

  const handleAdd = () => {
    setFormData(experienceModel);
    openModal();
  };

  return (
    <section>
      <Modal isOpen={isOpen}>
        <Form>
          <CloseBtn onClick={handleClose} />
          <Input
            type="text"
            id="studyTitle"
            value={formData.studyTitle}
            onChange={handleChange}
            label="Study title"
          />
          <Input
            type="text"
            id="schoolName"
            value={formData.schoolName}
            onChange={handleChange}
            label="School name"
          />

          <Input
            type="text"
            id="studyBigin"
            value={formData.studyBigin}
            onChange={handleChange}
            label="Start date"
          />

          <Input
            type="text"
            id="studyEnd"
            value={formData.studyEnd}
            onChange={handleChange}
            label="End date"
          />
          <button type="submit" onClick={handleSubmit}>
            Confirm
          </button>
        </Form>
      </Modal>
      <div className={anotherModalIsOpen ? 'hideInfos' : ''}>
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <title>Educational experience</title>
            <path d="M10,2H14A2,2 0 0,1 16,4V6H20A2,2 0 0,1 22,8V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V8A2,2 0 0,1 4,6H8V4A2,2 0 0,1 10,2M14,6V4H10V6H14M10.5,17.5L17.09,10.91L15.68,9.5L10.5,14.67L8.41,12.59L7,14L10.5,17.5Z" />
          </svg>
          Educational experience
        </h2>
        <Experiences
          experiences={curriculum}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
        <button type="button" onClick={handleAdd}>
          Add +
        </button>
      </div>
    </section>
  );
}

function Form({ children }) {
  return <form className="curriculumForm">{children}</form>;
}

function Experiences({ experiences, handleDelete, handleEdit }) {
  const experiencesList = experiences.map((experience) => {
    return (
      <ExpCard key={experience.id}>
        <h3>{experience.studyTitle}</h3>
        <p>{experience.schoolName}</p>
        <p>
          <span>{experience.studyBigin}</span> -{' '}
          <span>{experience.studyEnd}</span>
        </p>
        <div>
          <span className="separateLine"></span>
          <EditBtn
            itemId={experience.id}
            onClick={() => handleEdit(experience.id)}
            text=""
          />
          <DeleteBtn
            itemId={experience.id}
            onClick={() => handleDelete(experience.id)}
          />
        </div>
      </ExpCard>
    );
  });
  return experiencesList;
}

function ExpCard({ children }) {
  return <div className="experienceCard">{children}</div>;
}
function Input({ type, id, value, onChange, label }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        autoComplete="on"
      />
    </div>
  );
}

function DeleteBtn({ onClick, itemId }) {
  return (
    <button type="button" data-id={itemId} onClick={onClick}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="deleteBtn"
      >
        <title>delete button</title>
        <path d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M9,8H11V17H9V8M13,8H15V17H13V8Z" />
      </svg>
    </button>
  );
}

function EditBtn({ onClick, itemId }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="editBtn"
      data-id={itemId}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>Edit the informations</title>
        <path d="M5,3C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19H5V5H12V3H5M17.78,4C17.61,4 17.43,4.07 17.3,4.2L16.08,5.41L18.58,7.91L19.8,6.7C20.06,6.44 20.06,6 19.8,5.75L18.25,4.2C18.12,4.07 17.95,4 17.78,4M15.37,6.12L8,13.5V16H10.5L17.87,8.62L15.37,6.12Z" />
      </svg>
    </button>
  );
}
