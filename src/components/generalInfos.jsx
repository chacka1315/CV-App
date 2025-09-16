import { useState } from 'react';
export default function GeneralInformation() {
  const [general, setGeneral] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    profile: '',
  });

  //Handle the changes in this section
  const handleChange = (e) => {
    const fieldName = e.target.id;
    const value = e.target.value;
    const newGeneral = { ...general, [fieldName]: value };
    setGeneral(newGeneral);
  };

  //display the infos
  const emailLink = 'mailto:' + general.email;
  const phoneLink = 'tel:' + general.phone;
  return (
    <section className="generalInfos">
      <Form>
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
        <textarea
          id="profile"
          value={general.profile}
          onChange={handleChange}
        ></textarea>
      </Form>
      <div className="contacts">
        <a href={emailLink}>{general.email}</a>
        <a href={phoneLink}>{general.phone}</a>
        <p>{general.location}</p>
      </div>
      <div className="nameNprofile">
        <h1>{general.name}</h1>
        <p>{general.profile}</p>
      </div>
    </section>
  );
}

function capitalize(string) {
  if (typeof string !== 'string' || string.length === 0) {
    return string;
  }
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function Input({ type, id, value, onChange }) {
  return (
    <div>
      <label htmlFor={id}>{capitalize(id)}</label>
      <input type={type} id={id} value={value} onChange={onChange} />
    </div>
  );
}

function Form({ children }) {
  return <div className="generalInfoForm">{children}</div>;
}
