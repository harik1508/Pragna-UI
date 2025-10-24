'use client';

import { useRouter } from 'next/navigation';
import ListProducts from '../products/list/page';
import styles from '../styles/list.module.css';

const ProductsPage = () => {
  const router = useRouter();

  const handleAddProduct = () => {
    router.push('/products/add');
  };

  const handleEditProduct = (id: string) => {
    router.push(`/products/edit?id=${id}`);
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Products</h1>
        <button className={styles.addButton} onClick={handleAddProduct}>
          Add Product
        </button>
      </div>
      <div className={styles.listContainer}>
        <ListProducts onEditProduct={handleEditProduct} />
      </div>
    </div>
  );
};

export default ProductsPage;
