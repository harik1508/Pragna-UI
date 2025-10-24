'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredProducts, saveProducts, Product } from '../../utils/localStorageUtils';
import styles from '../../styles/list.module.css';

interface ListProductsProps {
  onEditProduct: (id: string) => void;
}

const ListProducts = ({ onEditProduct }: ListProductsProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const router = useRouter();

  useEffect(() => {
    const storedProducts = getStoredProducts();
    console.log('Initial Products:', storedProducts); // Debugging line
    setProducts(storedProducts.filter((product) => product.product_id)); // Ensure valid product IDs
  }, []);

  const handleEdit = (id: string) => {
    onEditProduct(id);
  };

  const handleDelete = (id: string) => {
    const confirmDelete = confirm('Are you sure you want to delete this product?');
    if (confirmDelete) {
      const updatedProducts = products.filter((product) => product.product_id !== id);
      setProducts(updatedProducts);
      saveProducts(updatedProducts);
      alert('Product deleted successfully!');
    }
  };

  if (products.length === 0) {
    return <p className={styles.emptyMessage}>No products found. Add some products to get started!</p>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Product List</h1>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Currency</th>
              <th>SKU</th>
              <th>Brand</th>
              <th>Attributes</th>
              <th>Category</th>
              <th>Inventory</th>
              <th>Media URLs</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product.product_id || `product-${index}`}>
                <td>{product.product_id}</td>
                <td>{product.name}</td>
                <td className={styles.description} title={product.description}>
                  {product.description}
                </td>
                <td className={styles.price}>{product.price}</td>
                <td>{product.currency}</td>
                <td>{product.sku}</td>
                <td>{product.brand_id}</td>
                <td className={styles.attributes}>
                  {product.attributes && Array.isArray(product.attributes)
                    ? product.attributes.map((attr) => `${attr.key}: ${attr.value}`).join(', ')
                    : 'N/A'}
                </td>
                <td>{product.category_id}</td>
                <td>{product.inventory_id}</td>
                <td className={styles.media}>
                  {Array.isArray(product.media_urls)
                    ? product.media_urls.join(', ')
                    : product.media_urls || 'N/A'}
                </td>
                <td>{product.status}</td>
                <td className={styles.actions}>
                  <button
                    className={`${styles.button} ${styles.edit}`}
                    onClick={() => handleEdit(product.product_id)}
                  >
                    Edit
                  </button>
                  <button
                    className={`${styles.button} ${styles.delete}`}
                    onClick={() => handleDelete(product.product_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListProducts;
