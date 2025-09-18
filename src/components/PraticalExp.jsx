import { useState } from 'react';
import { CloseBtn, Modal, Form } from './GeneralInfos';
import { Input } from './Curriculum';

export default function PraticalExp({
  isOpen,
  anotherModalIsOpen,
  openModal,
  closeModal,
}) {
  const experienceModel = {
    compagnyName: '',
    positionTitle: '',
    responsability: '',
    workBigin: '',
    workEnd: '',
    id: crypto.randomUUID(),
  };
  const [experiences, setExperiences] = useState([]);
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
    const respTab = formData.responsability.split('/');
    const cleanFormData = { ...formData, responsability: respTab };
    if (!onEdit) setExperiences([...experiences, cleanFormData]);

    if (onEdit) {
      let newExperiences = [];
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

  const handleDelete = (experienceId) => {
    const newExperiences = experiences.filter(
      (experience) => experience.id !== experienceId
    );
    setExperiences(newExperiences);
  };

  const handleEdit = (experienceId) => {
    const experience = experiences.find(
      (experience) => experience.id === experienceId
    );
    if (experience) {
      const respString = experience.responsability.join('/');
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
        <Form className="praticalExp">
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
          <Input
            type="text"
            id="responsability"
            value={formData.responsability}
            onChange={handleChange}
            label="Job's responsabilities (Seperate each by  a slash '/')"
            placeholder="Ex : Managing people/Writing letters..."
          />
          <Input
            type="text"
            id="workBigin"
            value={formData.studyBigin}
            onChange={handleChange}
            label="Start date"
          />

          <Input
            type="text"
            id="workEnd"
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
        <button type="button" onClick={handleAdd}>
          Add +
        </button>
      </div>
    </section>
  );
}
