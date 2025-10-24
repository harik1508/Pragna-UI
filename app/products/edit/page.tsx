'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getStoredProducts, saveProducts, Product } from '../../utils/localStorageUtils';
import styles from '../../styles/edit.module.css';

const EditProduct = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) {
      alert('Product ID not found!');
      router.push('/products/list');
      return;
    }

    const storedProducts = getStoredProducts();
    const existingProduct = storedProducts.find((item) => item.product_id === id);

    if (existingProduct) {
      setProduct(existingProduct);
    } else {
      alert('Product not found!');
      router.push('/products/list');
    }
  }, [id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProduct((prev) =>
      prev ? { ...prev, [name]: value } : null
    );
  };

  const handleComplexChange = (name: string, value: string) => {
    try {
      const parsedValue = JSON.parse(value);
      setProduct((prev) =>
        prev ? { ...prev, [name]: parsedValue } : null
      );
    } catch (error) {
      alert('Invalid JSON format');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;

    const storedProducts = getStoredProducts();
    const updatedProducts = storedProducts.map((item) =>
      item.product_id === id ? { ...product } : item
    );

    saveProducts(updatedProducts);
    alert('Product updated successfully!');
    router.push('/products/list');
  };

  if (!product) return <p className={styles.loading}>Loading product details...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Edit Product</h1>
      <form onSubmit={handleSubmit}>
        {/* Name Field */}
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>Product Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={product.name}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        {/* Description Field */}
        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.label}>Description</label>
          <textarea
            id="description"
            name="description"
            value={product.description}
            onChange={handleChange}
            className={styles.textarea}
          />
        </div>

        {/* Price Field */}
        <div className={styles.formGroup}>
          <label htmlFor="price" className={styles.label}>Price</label>
          <input
            type="number"
            id="price"
            name="price"
            value={product.price}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        {/* Currency Field */}
        <div className={styles.formGroup}>
          <label htmlFor="currency" className={styles.label}>Currency</label>
          <input
            type="text"
            id="currency"
            name="currency"
            value={product.currency}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        {/* SKU Field */}
        <div className={styles.formGroup}>
          <label htmlFor="sku" className={styles.label}>SKU</label>
          <input
            type="text"
            id="sku"
            name="sku"
            value={product.sku}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        {/* Brand ID Field */}
        <div className={styles.formGroup}>
          <label htmlFor="brand_id" className={styles.label}>Brand ID</label>
          <input
            type="text"
            id="brand_id"
            name="brand_id"
            value={product.brand_id}
            onChange={handleChange}
            className={styles.input}
          />
        </div>

        {/* Attributes Field */}
        <div className={styles.formGroup}>
          <label htmlFor="attributes" className={styles.label}>Attributes</label>
          <textarea
            id="attributes"
            name="attributes"
            value={JSON.stringify(product.attributes || [], null, 2)} // Convert array to JSON string
            onChange={(e) => handleComplexChange('attributes', e.target.value)}
            className={styles.textarea}
          />
        </div>

        {/* Category ID Field */}
        <div className={styles.formGroup}>
          <label htmlFor="category_id" className={styles.label}>Category ID</label>
          <input
            type="text"
            id="category_id"
            name="category_id"
            value={product.category_id}
            onChange={handleChange}
            className={styles.input}
          />
        </div>

        {/* Inventory ID Field */}
        <div className={styles.formGroup}>
          <label htmlFor="inventory_id" className={styles.label}>Inventory ID</label>
          <input
            type="number"
            id="inventory_id"
            name="inventory_id"
            value={product.inventory_id}
            onChange={handleChange}
            className={styles.input}
          />
        </div>

        {/* Media URLs Field */}
        <div className={styles.formGroup}>
          <label htmlFor="media_urls" className={styles.label}>Media URLs</label>
          <textarea
            id="media_urls"
            name="media_urls"
            value={JSON.stringify(product.media_urls || [], null, 2)} // Convert array to JSON string
            onChange={(e) => handleComplexChange('media_urls', e.target.value)}
            className={styles.textarea}
          />
        </div>

        {/* Status Field */}
        <div className={styles.formGroup}>
          <label htmlFor="status" className={styles.label}>Status</label>
          <select
            id="status"
            name="status"
            value={product.status}
            onChange={handleChange}
            className={styles.select}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <button type="submit" className={styles.button}>Update Product</button>
      </form>
    </div>
  );
};

export default EditProduct;
