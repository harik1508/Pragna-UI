import Image from 'next/image';
import { useState } from 'react';

// Update the image property to accept both string and StaticImageData
type Product = {
  name: string;
  brand: string;
  priceINR: number;
  image: string | StaticImageData;
};

type StaticImageData = {
  src: string;
  height: number;
  width: number;
  blurDataURL?: string;
};


export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="featuredproducts">
      <h2 style={{ fontSize: '2.2rem', color: 'blue', fontWeight: 'bold' }}>
        Featured Products
      </h2>
      <p style={{ fontSize: '1rem', fontWeight: 'bold' }}>
        Best Selling Notebooks are Here!
      </p>
      <div className="product-container">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [currency, setCurrency] = useState<'USD' | 'CAD' | 'GBP' | 'INR'>('INR');
  const exchangeRates: { USD: number; CAD: number; GBP: number; INR: number } = {
    USD: 0.012,
    CAD: 0.016,
    GBP: 0.0096,
    INR: 1,
  };
  const convertedPrice = (product.priceINR * exchangeRates[currency]).toFixed(2);

  return (
    <div className="pro">
      <div className="image-wrapper">
        <Image
          src={product.image}
          alt={`${product.name} image`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="fpimg"
        />
      </div>
      <div className="des">
        <span>{product.brand}</span>
        <h5>{product.name}</h5>
        <h4>
          {currency} {convertedPrice}
        </h4>
        <select
          value={currency}
          onChange={(e) =>
            setCurrency(e.target.value as 'USD' | 'CAD' | 'GBP' | 'INR')
          }
          className="currency-selector"
        >
          <option value="INR">INR</option>
          <option value="USD">USD</option>
          <option value="CAD">CAD</option>
          <option value="GBP">GBP</option>
        </select>
      </div>
      <button className="cart">Cart</button>
    </div>
  );
}
