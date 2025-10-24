'use client';

import { useRouter } from 'next/navigation';
import { getStoredBrands } from '../utils/localStorageUtils';

const BrandsPage = () => {
   const router = useRouter();
   const brands = getStoredBrands();

  const handleEditBrand = (brandId: string) => {
    router.push(`/brands/edit?id=${brandId}`);
  };
 
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-500 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Brands List</h1>
        <div className="flex justify-end mb-4">
          <button
            onClick={() => router.push('/brands/add')}
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Add Brand
          </button>
        </div>
        <ul className="space-y-4">
          {brands.map((brand) => (
            <li
              key={brand.brand_id}
              className="flex items-center justify-between p-4 bg-gray-100 rounded-lg shadow-sm hover:shadow-md"
            >
              <div className="flex items-center space-x-4">
                {brand.logo && (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-16 h-16 object-cover rounded-full border border-gray-300"
                  />
                )}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{brand.name}</h3>
                  <p className="text-gray-600">{brand.description}</p>
                </div>
              </div>
              <button
                onClick={() => handleEditBrand(brand.brand_id)}
                className="px-4 py-2 bg-purple-600 text-white font-medium rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BrandsPage;
