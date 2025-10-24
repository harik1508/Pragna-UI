'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredCategories } from '../utils/localStorageUtils';
import styles from '../styles/CategoryPage.module.css'; // Import the custom styles

const CategoryPage = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    // Load categories from localStorage when the component mounts
    setCategories(getStoredCategories());
  }, []);

  // Navigate to the Add Category page
  const handleAddCategory = () => {
    router.push('/categories/add'); // Ensure you have an Add Category page
  };

  // Navigate to the Edit Category page for a specific category
  const handleEditCategory = (id: string) => {
    router.push(`/categories/edit?id=${id}`); // Ensure the edit page is set up
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Categories</h1>

      <button className={styles.addButton} onClick={handleAddCategory}>
        Add Category
      </button>

      <div className={styles.categoryList}>
        {categories.length === 0 ? (
          <p className={styles.noCategories}>No categories available.</p>
        ) : (
          categories.map((category) => (
            <div key={category.category_id} className={styles.categoryCard}>
              <h2 className={styles.categoryName}>{category.name}</h2>
              <p className={styles.categoryDescription}>{category.description}</p>
              <p className={styles.categoryParent}>
                <strong>Parent Category:</strong>{' '}
                {category.parent_id ? category.parent_id : 'None'}
              </p>
              <button
                className={styles.editButton}
                onClick={() => handleEditCategory(category.category_id)}
              >
                Edit
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
