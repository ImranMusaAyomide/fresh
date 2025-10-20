import React from 'react';
import './SmarterLogistics.css';
import Pic1 from './assets/card1.svg'
import Play from './assets/play.svg'
const SmarterLogistics = () => {
  const steps = [
    {
      id: '01',
      title: 'Plug in Your Data',
      description: 'Upload shipment info or connect APIs — no coding needed',
      color: 'green',
    //   icon: '📊'
    },
    {
      id: '02',
      title: 'Plug in Your Data',
      description: 'Let our AI engine do the heavy lifting — better coding needed',
      color: 'purple',
    //   icon: '⚙️'
    },
    {
      id: '03',
      title: 'Plug in Your Data',
      description: 'Upload shipment info or connect APIs — no coding needed',
      color: 'orange',
    
    }
  ];

  return (
    <div className="logistics-container">
      <div className="logistics-header">
        <h1>Smarter Logistics in 3 Steps</h1>
        <p>We take the chaos out of logistics by giving you a clear, step-by-step workflow that just works.</p>
      </div>

      <div className="steps-grid">
        {steps.map((step, index) => (
          <div key={index} className={`step-card step-${step.color}`}>
            <div className="step-number">{step.id}</div>
            <h2>{step.title}</h2>
            <p>{step.description}</p>
                <img src={Pic1} alt="" />
            <div className="step-footer">
            </div>
          </div>
        ))}
      </div>

        <button> See How it Work <img src={Play} alt="" /></button>
    </div>
  );
};

export default SmarterLogistics;