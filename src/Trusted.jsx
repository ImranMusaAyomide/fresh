import React, { useState } from 'react';
import './Trusted.css';
import Roll from './assets/circle 4.svg';

const Trusted = () => {
  const [isPausedRow1, setIsPausedRow1] = useState(false);
  const [isPausedRow2, setIsPausedRow2] = useState(false);

  const testimonials = [
    {
      id: 1,
      text: "We trusted them, that warehouse we used to coordinate became easier to work with because they asked the questions we needed.",
      author: "David Dunker",
      color: "pink"
    },
    {
      id: 2,
      text: "We realized how their dashboards will make it easier to track goods as we import it in our daily work. It just plainly works.",
      author: "David Dunker",
      color: "green"
    },
    {
      id: 3,
      text: "We realized they help stakeholders understand our current freight goals as we move in daily analysis. I'd just planely recommend.",
      author: "David Dunker",
      color: "green-light"
    },
    {
      id: 4,
      text: "We trusted they help stakeholders understand our current freight goals as we move in daily analysis. I'd just plainly recommend.",
      author: "Team Dunker",
      color: "green-pale"
    },
    {
      id: 5,
      text: "We trusted them, that warehouse we used to coordinate became easier to work with because they asked the questions we needed.",
      author: "David Dunker",
      color: "pink"
    },
    {
      id: 6,
      text: "We realized they help stakeholders understand our current freight goals as we move in daily analysis. I'd just planely recommend.",
      author: "David Dunker",
      color: "green"
    },
    {
      id: 7,
      text: "We realized they help stakeholders understand our current freight goals as we move in daily analysis. I'd just planely recommend.",
      author: "David Dunker",
      color: "green-light"
    },
    {
      id: 8,
      text: "We realized they help stakeholders understand our current freight goals as we move in daily analysis. I'd just planely recommend.",
      author: "David Dunker",
      color: "green-pale"
    }
  ];

  // Split testimonials into two rows
  const row1Testimonials = testimonials.slice(0, 4);
  const row2Testimonials = testimonials.slice(4, 8);

  // Duplicate for seamless infinite scroll
  const duplicatedRow1 = [...row1Testimonials, ...row1Testimonials, ...row1Testimonials];
  const duplicatedRow2 = [...row2Testimonials, ...row2Testimonials, ...row2Testimonials];

  const handleCardClickRow1 = () => {
    setIsPausedRow1(true);
    setTimeout(() => {
      setIsPausedRow1(false);
    }, 3000);
  };

  const handleCardClickRow2 = () => {
    setIsPausedRow2(true);
    setTimeout(() => {
      setIsPausedRow2(false);
    }, 3000);
  };

  return (
    <section className="trusted-section">
      <div className="trusted-container">
        <div className="trusted-header">
          <h2>Trusted by Supply Chain Leaders</h2>
          <p>Real Stories, real impact --- from teams moving goods at global scale.</p>
        </div>

        <div className="testimonials-rows">
          {/* First Row - Scrolls Left */}
          <div className="testimonials-wrapper">
            <div className={`testimonials-grid scroll-left ${isPausedRow1 ? 'paused' : ''}`}>
              {duplicatedRow1.map((testimonial, index) => (
                <div 
                  key={`row1-${testimonial.id}-${index}`}
                  className={`testimonial-card testimonial-${testimonial.color}`}
                  onClick={handleCardClickRow1}
                >
                  <div className="testimonial-content">
                    <p className="testimonial-text">{testimonial.text}</p>
                  </div>
                  <div className="testimonial-author">
                    <p>{testimonial.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Second Row - Scrolls Right */}
          <div className="testimonials-wrapper">
            <div className={`testimonials-grid scroll-right ${isPausedRow2 ? 'paused' : ''}`}>
              {duplicatedRow2.map((testimonial, index) => (
                <div 
                  key={`row2-${testimonial.id}-${index}`}
                  className={`testimonial-card testimonial-${testimonial.color}`}
                  onClick={handleCardClickRow2}
                >
                  <div className="testimonial-content">
                    <p className="testimonial-text">{testimonial.text}</p>
                  </div>
                  <div className="testimonial-author">
                    <p>{testimonial.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <section className='certified'>
        <h1>Certified and Global Accredited</h1>
        <div className='asset-con'>
            <img src={Roll} alt="" />
            <img src={Roll} alt="" />
            <img src={Roll} alt="" />
            <img src={Roll} alt="" />
            <img src={Roll} alt="" />
        </div>
      </section>
    </section>
  );
};

export default Trusted;