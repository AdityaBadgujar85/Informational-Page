import React from 'react';
import Introduction from './Introduction';
import MissionVision from './MissionVision';
import WhyChooseUs from './WhyChooseUs';
import Footer from '../Footer/Footer';
function About() {
    return ( 
        <div>
            <Introduction/>
            <MissionVision/>
            <WhyChooseUs/>
            <Footer/>
        </div>
     );
}

export default About;