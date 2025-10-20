import React from 'react'
import Logo from './assets/logo.svg'
import './Header.css'
import Modern from './assets/modern.svg'
import Right from './assets/ep_right.svg'
import Play from './assets/play.svg'
import Bigasset from './assets/asset-img.svg'
import Shoptify from './assets/shoptify.svg'
import Amazon from './assets/amazon.svg' 
import Fedex from './assets/fedex.svg'
import Oracle from './assets/ORACLE.svg'
import Dhl from './assets/dhl.svg'
import Walmart from './assets/walmart.svg'


const Header = () => {
  return (
    <div>
        <header className='flex'>
            <div className='logo'>
                <img src={Logo} alt="" />
            </div>
            <div className='link'>
                <a href="#">Solution</a>
                <a href="#">Resources</a>
                <a href="#">How it works</a>
                <a href="#">Pricing</a>
                <a href="#">About Us</a>
            </div>
            <div className='btns'>
                <a href='#'>Login</a>
                <button>Book a Demo</button>
            </div>
        </header>
         <section className='middle'>
            <button><img src={Modern} alt="" />Designed for modern  chains</button>
            <h1>Control Every Shipper,
                From Supplier to Customer</h1>
            <p>A cloud -based logistics platform that gives you real-time visibility,
            lower cost, and end-to-end control of your supply chain.</p>
         </section>
         <div className='btn-flex'>
            <button>Book a Demo <img src={Right} alt="" /></button>
            <button className='no-background'>See How to Works <img src={Play} alt="" /></button>
         </div>
         <p className='flex'>Trusted by 200+ logistics teams worldwide</p>
         <img src={Bigasset} alt=""  className='chain'/>
         <div className='logo-partner'>
            <img src={Shoptify} alt="" />
            <img src={Amazon} alt="" />
            <img src={Fedex} alt="" />
            <img src={Oracle} alt="" />
            <img src={Dhl} alt="" />
            <img src={Walmart} alt="" />
         </div>
    </div>
  )
}

export default Header
