import React from 'react'
import {
  DocumentText48Regular,
  Clock48Regular,
    Building48Regular,  
    ShieldAdd48Regular
} from "@fluentui/react-icons";
import './pages.css'
import badge from '../images/star.png'
import { NavLink } from "react-router-dom";
function Home() {

  return (
    <>
      <div className="containerHome">
        <div className="textAreaHome">
          <div className="badgeText">
            <img src={badge} className='badgeImg' alt="Badge"/>
            <p className='p1'>Established Excellence</p>
          </div>
          <div className="mainHeadingTextHome">
            <h1>OVER 15 YEARS OF <span className='highlights'>TRUSTED SERVICES</span></h1>
          </div>
          <div className="subHeadingTextHome">
            <p>Shreelaxmi Enterprises is a leading provider of high-quality products and services, dedicated to delivering excellence and customer satisfaction. With a strong commitment to innovation and reliability, we have established ourselves as a trusted name in the industry.</p>
          </div>
          <div className="buttonsLinksHome">
          <NavLink to='/contact' className="ContactbuttonLink">Contact Us →</NavLink>
          <NavLink to='/about' className="ServicesbuttonLink">Services</NavLink>
          </div>
        </div>
        <div className="imageAreaHome">
          <div className="imageContainerHome">

          </div>
        </div>
        
      </div>
      <div className="stripDescribed">
          <div className="components">
            <h2>15+ Years</h2>
            <p>INDUSTRY EXPERIENCE</p>
          </div>|
          <div className="components">
            <h2>90+</h2>
            <p>TRUSTED CLIENTS</p>
          </div>|
          <div className="components">
            <h2>FAST+</h2>
            <p>PROCESSING GUARANTEE</p>
          </div>|
          <div className="components">
            <h2>100%</h2>
            <p>CUSTOMER SATISFACTION</p>
          </div>
        </div>
        <div className="expertiseHome">
    <h3>CORE EXPERTISE</h3>
    <h1>Infrastructure Solutions for a <br /> Modern India.</h1>
  <div className="expertiseComponent">
    <div className="expertiseItems">
      <div className="icon">
        <DocumentText48Regular />
      </div>
      <h1>NOC Registration</h1>
      <p>We assist in obtaining No Objection Certificates (NOC) for <strong>Transformer (T/F), DG Sets, Lifts, and Escalators</strong>. Our team manages the complete process—from documentation and approvals to final certification—ensuring full compliance with government regulations and safety standards.</p>
    </div>
    <div className="expertiseItems">
      <div className="icon">
        <Clock48Regular />
      </div>
      <h1>NOC Renewal</h1>
      <p>Avoid disruptions with our NOC renewal services for <strong>Transformer (T/F), DG Sets, Lifts, and Escalators</strong>. We ensure timely renewals, proper inspections, and updated documentation so your operations continue smoothly without legal or compliance issues.</p>
    </div>
    <div className="expertiseItems">
      <div className="icon">
        <Building48Regular />
      </div>
      <h1>Premise Registration</h1>
      <p>We handle premise registration for properties equipped with <strong>Lifts, and Escalators</strong>. Our service ensures that your site is properly registered and meets all regulatory requirements for safe and legal operation.</p>
    </div>
    <div className="expertiseItems">
      <div className="icon">
        <ShieldAdd48Regular />
      </div>
      <h1>Insurance Services</h1>
      <p>We offer insurance registration and renewal for <strong>Transformers (T/F), DG Sets, Lifts, and Escalators</strong>, ensuring the right coverage and timely renewals. Our team handles all documentation, keeping your assets protected, compliant, and risk-free at all times.</p>
      <p></p>
    </div>
  </div>
        </div>
     
    </>
  )
}

export default Home
