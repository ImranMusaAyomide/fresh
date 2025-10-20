import React from 'react'
import './Footer.css'
import Ship from './assets/ship.svg'
import Logo from './assets/logo.svg'

const Footer = () => {
  return (
    <section className='footer-bg'>
        <img src={Ship} alt="" className='ship' />
        <section className='flex-in'>

            <main className='footer-info'>
                <section className='first'>
                    <div className='logo-side'>
                        <img src={Logo} alt="" />
                    </div>
                    <div className='links'>
                        <i class="fa-brands fa-facebook-f"></i>
                        <i class="fa-brands fa-x-twitter"></i>
                        <i class="fa-brands fa-whatsapp"></i>
                    </div>
                    <p>Supportshipsphere@gmail.com</p>                    
                </section>
            <section className='footer-links'>
                <div>
                    <h1>Support</h1>
                    <a href="#">Contact Us</a>
                    <a href="#">FAQs</a>
                    <a href="#">Live Chat</a>                    
                </div>
                <div>
                    <h1>Quick Link</h1>
                    <a href="#">Quick Links</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Privacy Policy</a>                          
                </div>
                <div>
                    <h1>Quick Link</h1>
                    <a href="#">Quick Links</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Privacy Policy</a>                          
                </div>
            </section> 
            
            </main>          

        </section>
    </section>
  )
}

export default Footer
