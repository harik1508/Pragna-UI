'use client';

import './global.css';
// import Image from 'next/image';
// import Link from 'next/link';
import Banner from '@/components/banner/banner';
import Display from '@/components/Display/page';
import Products from '@/components/Products/page';


export default function Home() {


  return (
  <div>
   <Banner/>
   <Display />
   <Products />
  </div>  
  )
};


 