import React from 'react';
import Image, { StaticImageData } from 'next/image';

type ArrivalItem = {
  image: string | StaticImageData; // Allow string or StaticImageData
  brand: string;
  name: string;
  price: string;
};

type NewArrivalsProps = {
  items: ArrivalItem[];
};

function ArrivalCard({ image, brand, name, price }: ArrivalItem) {
  return (
    <div className="newone">
      <Image src={image} alt={`${name} img`} className="naimg" />
      <div className="desc">
        <span>{brand}</span>
        <h5>{name}</h5>
        <h4>{price}</h4>
      </div>
      <button className="cart">Cart</button>
    </div>
  );
}

export default function NewArrivals({ items }: NewArrivalsProps) {
  return (
    <section className="newarrivals">
      <h2 style={{ fontSize: '2.2rem', color: 'blue', fontWeight: 'bold' }}>
        New Arrivals
      </h2>
      <p style={{ fontSize: '1rem', fontWeight: 'bold' }}>
        Best Selling Notebooks are Here!
      </p>
      <div className="arrival-container">
        {items.map((item, index) => (
          <ArrivalCard
            key={index}
            image={item.image}
            brand={item.brand}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
}
