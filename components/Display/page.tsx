import Image from 'next/image';
function Display(){

    return(
        <div className="display">
 <h1> Welcome to IQ Notebook  Smart Notebooks for Smarter Minds! </h1>
 <h3>Designed for Excellence, Built for Productivity
 At IQ Notebook, we craft premium-quality notebooks to enhance your writing, learning, and productivity. Whether you're a student, professional, or creative thinker, our notebooks offer superior paper quality, durability, and a seamless writing experience.</h3>
         <div className="flex-container">
            <div>
                <Image
                src="/assets/IQ10.jpeg"
                alt="image of a boook" 
                height = {500}
                width = {300}
                />
            </div>
            <div>
            <Image
                src="/assets/IQ5.jpeg"
                alt="image of a boook" 
                height = {500}
                width = {300}
                />
            </div>
            <div>
            <Image
                src="/assets/IQ4.jpeg"
                alt="image of a boook" 
                height = {500}
                width = {300}
                />
            </div>
         </div>
        </div>
    )
}

export default Display;