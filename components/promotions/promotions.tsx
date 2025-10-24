import Image from 'next/image';

import kidssale from '../../public/assets/Kidsone.png';
import studentsale from '../../public/assets/Studentone.png';
import freeship from '../../public/assets/freeshipping.png';
import proffesional from '../../public/assets/professionalone.png';
import deals from '../../public/assets/Dealsone.png';
import promotion from '../../public/assets/promotionsone.png';

export default function Promotions() {
  return (
    <section className='promotions'>
    <div className='fe-box'>
    <Image src={kidssale} alt='Kids Sale Img'/>
      <h6><strong>Kids Sale</strong></h6>
    </div>

    <div className='fe-box'>
    <Image src={freeship} alt='Free Shipping Img'/>
      <h6><strong>Free Shipping</strong></h6>
    </div>

    <div className='fe-box'>
    <Image src={studentsale} alt='Student Sale Img'/>
      <h6><strong>Student Sale</strong></h6>
    </div>

    <div className='fe-box'>
    <Image src={promotion} alt='Promotions Img'/>
      <h6><strong>Promotions</strong></h6>
    </div>

    <div className='fe-box'>
    <Image src={proffesional} alt='Professionals Img'/>
      <h6><strong>Professionals</strong></h6>
    </div>

    <div className='fe-box'>
    <Image src={deals} alt='Deals Img'/>
      <h6><strong>Deals</strong></h6>
    </div>
   </section>

  );
}
