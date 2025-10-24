'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredCategories, saveCategories } from '../../utils/localStorageUtils';
import styles from '../../styles/AddCategoryPage.module.css'; // Custom styles

const AddCategoryPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    category_id: '',
    name: '',
    description: '',
    parent_id: '', // Added parent_id for hierarchical categories
  });

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newCategory = {
      ...formData,
      category_id: Date.now().toString(), // Generate a unique ID using the timestamp
    };

    const updatedCategories = [...getStoredCategories(), newCategory];
    saveCategories(updatedCategories);
    router.push('/categories'); // Redirect to the category list page after saving
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Add New Category</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Category Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="parent_id">Parent Category</label>
          <select
            id="parent_id"
            name="parent_id"
            value={formData.parent_id}
            onChange={handleChange}
          >
            <option value="">None</option>
            {/* You can dynamically load the options from existing categories if needed */}
            <option value="1">Category 1</option>
            <option value="2">Category 2</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <button type="submit" className={styles.submitButton}>
            Add Category
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCategoryPage;
