import React from 'react'
import './Features.css'
import Illustration1 from './assets/illustration1.svg'
import Illustration2 from './assets/illustration2.svg'
import Illustration3 from './assets/illustration3.svg'
import Illustration4 from './assets/illustration4.svg'
import Illustration5 from './assets/illustration5.svg'


const Features = () => {
  return (
    <section className='background-laydown'>
        <div className='text-center'>        <h1>Key Features that Power
            Your Supply Chain</h1>
            <p>Features built around the challenges your faces every day in shipping</p></div> 

    <section className='card-container'>
        <div className='card1'>
                <h2>Real Time Visibility </h2>
                <img src={Illustration1} alt="" />
                <p>Track everything everywhere monitor 
                    shipments across land sea and air</p>
            </div>
            <div className='card2'>
                <h2>Real Time Visibility </h2>
                <img src={Illustration2} alt="" />
                <p>Track everything everywhere monitor 
                    shipments across land sea and air</p>
            </div>
            <div className='card3'>
                <h2>Real Time Visibility </h2>
                <img src={Illustration3} alt="" />
                <p>Track everything everywhere monitor 
                    shipments across land sea and air</p>
         </div>        
    </section>
    <section className='belowCard'>
        <div className='cardLarge1'>
            <h1>Curt Logistics Costs</h1>
            <img src={Illustration4} alt="" />
            <p>Track everything everywhere monitor shipments across land 
            sea and air</p>
        </div>
        <div className='cardLarge2'>
            <h1>Curt Logistics Costs</h1>
            <img src={Illustration5} alt="" />
            <p>Track everything everywhere monitor shipments across land 
            sea and air</p>
        </div>

    </section>
    </section>
  )
}

export default Features
