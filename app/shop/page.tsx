'use client';

import React from 'react'
import Promotions from '@/components/promotions/promotions';
import FeaturedProducts from '@/components/featureproducts/featureproducts';
import Explore from '@/components/explore/explore';
import Deals from '@/components/deals/deals';
import NewArrivals from '@/components/newarrivals/newarrivals';
// import { useState } from 'react';
// import kidssale from '../public/assets/Kidsone.png';
// import studentsale from '../public/assets/Studentone.png';
// import freeship from '../public/assets/freeshipping.png';
// import proffesional from '../public/assets/professionalone.png';
// import deals from '../public/assets/Dealsone.png';
// import promotion from '../public/assets/promotionsone.png';
import rulebook from '../../public/assets/spiral.png';
import whitebook from '../../public/assets/white.png';
import gridbook from '../../public/assets/grid.png';
import spiralbook from '../../public/assets/spiral.png';



const page = () => {

    const products = [
      { name: 'Rule Note Book', brand: 'Pragna', priceINR: 100, image: rulebook },
      { name: 'White Note Book', brand: 'Pragna', priceINR: 120, image: whitebook },
      { name: 'Grid Note Book', brand: 'Pragna', priceINR: 150, image: gridbook },
      { name: 'Spiral Note Book', brand: 'Pragna', priceINR: 200, image: spiralbook },
      { name: 'Rule Note Book', brand: 'Pragna', priceINR: 100, image: rulebook },
      { name: 'White Note Book', brand: 'Pragna', priceINR: 120, image: whitebook },
      { name: 'Grid Note Book', brand: 'Pragna', priceINR: 150, image: gridbook },
      { name: 'Spiral Note Book', brand: 'Pragna', priceINR: 200, image: spiralbook }
    ];
    
    const arrivalItems = [
      { image: rulebook, brand: 'Pragna', name: 'Rule Note Book', price: '40$' },
      { image: whitebook, brand: 'Pragna', name: 'White Note Book', price: '40$' },
      { image: rulebook, brand: 'Pragna', name: 'Rule Note Book', price: '40$' },
      { image: whitebook, brand: 'Pragna', name: 'White Note Book', price: '40$' },
      { image: rulebook, brand: 'Pragna', name: 'Rule Note Book', price: '40$' },
      { image: whitebook, brand: 'Pragna', name: 'White Note Book', price: '40$' },
      { image: rulebook, brand: 'Pragna', name: 'Rule Note Book', price: '40$' },
      { image: whitebook, brand: 'Pragna', name: 'White Note Book', price: '40$' },
    ];
  
  return (
    <div>
   <Promotions />
   <FeaturedProducts  products={products}/>
   <Explore/>
   <NewArrivals items={arrivalItems} />
   <Deals/>
   </div>
  )
}

export default page;