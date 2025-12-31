import { useState } from 'react';
import type React from 'react';
import { CloseBtn, Modal, Form } from './GeneralInfos.tsx';
import '../styles/curriculum.css';

type CurriculumPropsType = {
  isOpen: boolean;
  anotherModalIsOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

interface Study {
  studyTitle: string;
  schoolName: string;
  studyBigin: string;
  studyEnd: string;
  id: string;
}
export default function Curriculum({
  isOpen,
  anotherModalIsOpen,
  openModal,
  closeModal,
}: CurriculumPropsType) {
  const experienceModel: Study = {
    studyTitle: '',
    schoolName: '',
    studyBigin: '',
    studyEnd: '',
    id: crypto.randomUUID(),
  };
  const [curriculum, setCurriculum] = useState<Study[]>([]);
  const [formData, setFormData] = useState(experienceModel);
  const [onEdit, setOnEdit] = useState<Study | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fieldName = e.target.id;
    const value = e.target.value;
    const newFormData = { ...formData, [fieldName]: value };
    setFormData(newFormData);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!onEdit) setCurriculum([...curriculum, formData]);

    if (onEdit) {
      let newCurriculum: Study[] = [];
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

  const handleDelete = (experienceId: string) => {
    const newCurriculum = curriculum.filter(
      (experience) => experience.id !== experienceId
    );
    setCurriculum(newCurriculum);
  };

  const handleEdit = (experienceId: string) => {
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
        <Form className="curriculumForm" onSubmit={handleSubmit}>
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
          <button type="submit">Confirm</button>
        </Form>
      </Modal>
      <div className={anotherModalIsOpen ? 'hideInfos' : ''}>
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <title>school</title>
            <path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z" />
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

type ExpPropsType = {
  experiences: Study[];
  handleDelete: (id: string) => void;
  handleEdit: (id: string) => void;
};

function Experiences({ experiences, handleDelete, handleEdit }: ExpPropsType) {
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

function ExpCard({ children }: { children: React.ReactNode }) {
  return <div className="experienceCard">{children}</div>;
}

type InputPropsType = {
  type: string;
  id: string;
  value: string;
  label: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function Input({
  type,
  id,
  value,
  onChange,
  label,
  placeholder = '',
}: InputPropsType) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete="on"
      />
    </div>
  );
}

type ButtonProps = {
  onClick: () => void;
  text?: string;
  itemId: string;
};

function DeleteBtn({ onClick, itemId }: ButtonProps) {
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

function EditBtn({ onClick, itemId }: ButtonProps) {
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

export { Input, ExpCard, EditBtn, DeleteBtn };
