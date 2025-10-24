'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getStoredBrands, saveBrands, Brand } from '../../utils/localStorageUtils';

const EditBrandPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const brandId = searchParams.get('id');

  const [brand, setBrand] = useState<Brand | null>(null);
  const [formData, setFormData] = useState<Brand>({
    brand_id: '',
    name: '',
    description: '',
    logo: '',
  });

  useEffect(() => {
    const storedBrands = getStoredBrands();
    const brandToEdit = storedBrands.find((brnd) => brnd.brand_id === brandId);
    if (brandToEdit) {
      setBrand(brandToEdit);
      setFormData(brandToEdit);
    } else {
      router.push('/brands');
    }
  }, [brandId, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedBrands = getStoredBrands().map((brnd) =>
      brnd.brand_id === formData.brand_id ? formData : brnd
    );
    saveBrands(updatedBrands);
    router.push('/brands');
  };

  if (!brand) return <p className="text-center text-lg text-gray-700">Loading brand...</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-400 to-blue-500">
      <div className="w-full max-w-lg p-8 bg-white rounded-lg shadow-md">
        <h1 className="mb-6 text-2xl font-semibold text-center text-gray-800">Edit Brand</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-700">
              Brand Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
              rows={4}
            />
          </div>
          <div>
            <label htmlFor="logo" className="block mb-2 text-sm font-medium text-gray-700">
              Logo (URL or Path)
            </label>
            <input
              type="text"
              id="logo"
              name="logo"
              value={formData.logo}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-white bg-teal-500 rounded-lg shadow-md hover:bg-teal-600 focus:ring-2 focus:ring-teal-400 focus:outline-none"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBrandPage;
