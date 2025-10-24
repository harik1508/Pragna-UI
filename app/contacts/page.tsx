'use client'
import React , { useState, ChangeEvent, FormEvent } from 'react' ;
import styles from "../styles/contact.module.css";

// Define the type for the form data
interface FormData {
  fullName: string;
  email: string;
  number: string;
  query: string;
}

const Contact: React.FC = () => {
  // Initialize the form data state
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    number: '',
    query: '',
  });

  // Handle input change
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // Save data to local storage
    const storedContacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    localStorage.setItem('contacts', JSON.stringify([...storedContacts, formData]));
    alert('Your data has been saved successfully!');
    setFormData({ fullName: '', email: '', number: '', query: '' }); // Reset the form
  };

  return (
    <div>
      <div className={styles.talk}>
        <h1>Talk with our team</h1>
        <p>
          Fill out Your Information and Pragna
          <br />
          representative will reach out to you. Have a
          <br />
          simple question? <span>checkout our FAQ</span><br></br>
          Email us at : <span>pragnainfo@gmail.com</span>
        </p>
      </div>

      <div className={styles.form}>
        <form onSubmit={handleSubmit}>
          <label className={styles.field}>
            Full Name*
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              placeholder="Enter Your Name"
              onChange={handleChange}
              required
            />
          </label>
          <br />
          <label className={styles.field}>
            Email*
            <input
              type="email"
              name="email"
              value={formData.email}
              placeholder="Enter Your Email"
              onChange={handleChange}
              required
            />
          </label>
          <br />
          <label className={styles.field}>
            Number*
            <input
              type="text"
              name="number"
              value={formData.number}
              placeholder="Enter Your Number"
              onChange={handleChange}
              required
            />
          </label>
          <br />
          <label className={styles.field}>
            What would you like to discuss?
            <input
              type="text"
              name="query"
              value={formData.query}
              placeholder="Write your query"
              onChange={handleChange}
              required
            />
          </label>
          <br />
          <label className={styles.field}>
            <input type="submit" value="Submit" />
          </label>
        </form>
      </div>
    </div>
  );
};

export default Contact;
