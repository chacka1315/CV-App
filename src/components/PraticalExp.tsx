import React, { useState } from 'react';
import { CloseBtn, Modal, Form } from './GeneralInfos';
import { Input, ExpCard, EditBtn, DeleteBtn } from './Curriculum';
import '../styles/praticalExp.css';

type ExpPropsType = {
  isOpen: boolean;
  anotherModalIsOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

interface Responstability {
  name: string;
  id: string;
}

interface Expercience {
  compagnyName: string;
  positionTitle: string;
  responsability: Responstability[] | string;
  workBigin: string;
  workEnd: string;
  id: string;
}

export default function PraticalExp({
  isOpen,
  anotherModalIsOpen,
  openModal,
  closeModal,
}: ExpPropsType) {
  const experienceModel: Expercience = {
    compagnyName: '',
    positionTitle: '',
    responsability: [],
    workBigin: '',
    workEnd: '',
    id: crypto.randomUUID(),
  };

  const [experiences, setExperiences] = useState<Expercience[]>([]);
  const [formData, setFormData] = useState(experienceModel);
  const [onEdit, setOnEdit] = useState<Expercience | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fieldName = e.target.id;
    const value = e.target.value;
    const newFormData = { ...formData, [fieldName]: value };
    setFormData(newFormData);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let respTab: Responstability[] = [];
    if (typeof formData.responsability === 'string') {
      respTab = formData.responsability.split('/').map((resp) => {
        return { name: resp, id: crypto.randomUUID() };
      });
    }

    const cleanFormData = { ...formData, responsability: respTab };
    if (!onEdit) setExperiences([...experiences, cleanFormData]);

    if (onEdit) {
      let newExperiences: Expercience[] = [];
      experiences.forEach((experience) => {
        newExperiences.push(
          experience.id === onEdit.id
            ? { ...formData, responsability: respTab }
            : experience
        );
      });
      setExperiences(newExperiences);
    }
    setOnEdit(null);
    closeModal();
  };

  const handleDelete = (experienceId: string) => {
    const newExperiences = experiences.filter(
      (experience) => experience.id !== experienceId
    );
    setExperiences(newExperiences);
  };

  const handleEdit = (experienceId: string) => {
    const experience = experiences.find(
      (experience) => experience.id === experienceId
    );

    if (!experience) return;

    if (Array.isArray(experience.responsability)) {
      let respTab = experience.responsability.map((resp) => resp.name);
      const respString = respTab.join('/');
      const cleanExperience = { ...experience, responsability: respString };
      setFormData(cleanExperience);
      setOnEdit(cleanExperience);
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
        <Form className="praticalExpForm" onSubmit={handleSubmit}>
          <CloseBtn onClick={handleClose} />
          <Input
            type="text"
            id="compagnyName"
            value={formData.compagnyName}
            onChange={handleChange}
            label="Compagny name"
          />
          <Input
            type="text"
            id="positionTitle"
            value={formData.positionTitle}
            onChange={handleChange}
            label="Position title"
          />
          <div>
            <label htmlFor="responsability">Job's responsabilities</label>
            <input
              type="text"
              id="responsability"
              value={formData.responsability.toString()}
              onChange={handleChange}
              placeholder="Ex : Managing people/Writing letters..."
              autoComplete="on"
            />
            <span>Seperate each by a slash '/'</span>
          </div>
          <Input
            type="text"
            id="workBigin"
            value={formData.workBigin}
            onChange={handleChange}
            label="Start date"
          />

          <Input
            type="text"
            id="workEnd"
            value={formData.workEnd}
            onChange={handleChange}
            label="End date"
          />
          <button type="submit">Confirm</button>
        </Form>
      </Modal>
      <div className={anotherModalIsOpen ? 'hideInfos' : ''}>
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <title>Pratical experience</title>
            <path d="M10,2H14A2,2 0 0,1 16,4V6H20A2,2 0 0,1 22,8V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V8A2,2 0 0,1 4,6H8V4A2,2 0 0,1 10,2M14,6V4H10V6H14M10.5,17.5L17.09,10.91L15.68,9.5L10.5,14.67L8.41,12.59L7,14L10.5,17.5Z" />
          </svg>
          Pratical experience
        </h2>
        <Experiences
          experiences={experiences}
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

type DisplayExpProps = {
  experiences: Expercience[];
  handleDelete: (id: string) => void;
  handleEdit: (id: string) => void;
};

function Experiences({
  experiences,
  handleDelete,
  handleEdit,
}: DisplayExpProps) {
  const experiencesList = experiences.map((experience) => {
    return (
      <ExpCard key={experience.id}>
        <div>
          <div className="dates">
            <p>{experience.workBigin}</p>
            <p>-</p>
            <p>{experience.workEnd}</p>
          </div>
          <span></span>
          <div>
            <h3>{experience.compagnyName}</h3>
            <p>{experience.positionTitle}</p>
            <List responsability={experience.responsability} />
          </div>
        </div>

        <div className="manageBtns">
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

type ListProps = {
  responsability: Responstability[] | string;
};
function List({ responsability }: ListProps) {
  if (Array.isArray(responsability)) {
    const list = responsability.map((resp) => (
      <li key={resp.id}>{resp.name}</li>
    ));
    return <ul>{list}</ul>;
  }
}
