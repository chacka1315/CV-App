import { useState } from 'react';
import type React from 'react';
import '../styles/generalInfos.css';

type GInfosPropsType = {
  isOpen: boolean;
  anotherModalIsOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

interface InitGeneralInfos {
  name: string;
  email: string;
  phone: string;
  location: string;
  profile: string;
}

export default function GeneralInformation({
  isOpen,
  anotherModalIsOpen,
  openModal,
  closeModal,
}: GInfosPropsType) {
  const initialGeneral: InitGeneralInfos = {
    name: 'Your name',
    email: 'CV@gmail.com',
    phone: 'Phone',
    location: 'Here',
    profile: '',
  };

  const [general, setGeneral] = useState(initialGeneral);
  const [prevGeneral, setPrevGeneral] = useState(initialGeneral);

  //Handle the changes in this section
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const fieldName = e.target.id;
    const value = e.target.value;
    const newGeneral = { ...general, [fieldName]: value };
    setGeneral(newGeneral);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPrevGeneral({ ...general });
    closeModal();
  };

  const handleClose = () => {
    setGeneral(prevGeneral);
    closeModal();
  };

  const handleReset = () => {
    setGeneral(initialGeneral);
  };
  //display the infos
  const emailLink = 'mailto:' + general.email;
  const phoneLink = 'tel:' + general.phone;
  return (
    <section>
      <Modal isOpen={isOpen}>
        <Form className="genearalInfosForm" onSubmit={handleSubmit}>
          <CloseBtn onClick={handleClose} />
          <Input
            type="text"
            id="name"
            value={general.name}
            onChange={handleChange}
          />
          <Input
            type="email"
            id="email"
            value={general.email}
            onChange={handleChange}
          />
          <Input
            type="tel"
            id="phone"
            value={general.phone}
            onChange={handleChange}
          />
          <Input
            type="text"
            id="location"
            value={general.location}
            onChange={handleChange}
          />
          <div>
            <label htmlFor="profile">Profile</label>
            <textarea
              id="profile"
              value={general.profile}
              onChange={handleChange}
            ></textarea>
          </div>
          <div className="formBtn">
            <button type="button" onClick={handleReset}>
              Reset
            </button>
            <button type="submit">Confirm</button>
          </div>
        </Form>
      </Modal>

      <div className={anotherModalIsOpen ? 'hideInfos' : 'showInfos'}>
        <div className="contacts">
          <a href={emailLink}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <title>email</title>
              <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" />
            </svg>
            {general.email}
          </a>
          <a href={phoneLink}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <title>phone</title>
              <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" />
            </svg>
            {general.phone}
          </a>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <title>map-marker</title>
              <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z" />
            </svg>
            <p>{general.location}</p>
          </div>
        </div>
        <div className="nameNprofile">
          <h1>{general.name}</h1>
          <div>
            <h2>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <title>account</title>
                <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
              </svg>
              Profile
            </h2>
            <p>{general.profile}</p>
          </div>
        </div>
        <EditBtn onClick={openModal} text="Edit" />
      </div>
    </section>
  );
}

function capitalize(string: string) {
  if (typeof string !== 'string' || string.length === 0) {
    return string;
  }
  return string.charAt(0).toUpperCase() + string.slice(1);
}

type InputPropsType = {
  type: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
function Input({ type, id, value, onChange }: InputPropsType) {
  return (
    <div>
      <label htmlFor={id}>{capitalize(id)}</label>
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

type FormPropsType = {
  children: React.ReactNode;
  className: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

function Form({ children, className, onSubmit }: FormPropsType) {
  return (
    <form className={className} onSubmit={onSubmit}>
      {children}
    </form>
  );
}

type ButtonProps = {
  onClick: () => void;
  text?: string;
};

function EditBtn({ onClick, text = '' }: ButtonProps) {
  return (
    <button type="button" onClick={onClick} className="editBtn">
      {text}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>Edit the informations</title>
        <path d="M5,3C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19H5V5H12V3H5M17.78,4C17.61,4 17.43,4.07 17.3,4.2L16.08,5.41L18.58,7.91L19.8,6.7C20.06,6.44 20.06,6 19.8,5.75L18.25,4.2C18.12,4.07 17.95,4 17.78,4M15.37,6.12L8,13.5V16H10.5L17.87,8.62L15.37,6.12Z" />
      </svg>
    </button>
  );
}

function CloseBtn({ onClick }: ButtonProps) {
  return (
    <button type="button" onClick={onClick} className="closeBtn">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>close</title>
        <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
      </svg>
    </button>
  );
}

type ModalPropsType = {
  children: React.ReactElement;
  isOpen: boolean;
};
function Modal({ children, isOpen }: ModalPropsType) {
  return (
    <div className={isOpen ? 'showModal modal' : 'hideModal'}>{children}</div>
  );
}

export { CloseBtn, Modal, EditBtn, Form };
