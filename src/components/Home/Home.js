import React from 'react';
import CarouselImg from './CarouselImg';
import PopularDestinations from './PopularDestinations';
import TopTourPackages from './TopTourPackages';
import Footer from '../Footer/Footer';
function Home() {
    return ( 
        <div style={{marginBottom:'5rem'}}>
            <CarouselImg/>
            <PopularDestinations/>
            <TopTourPackages/>
            <Footer/>
        </div>
     );
}

export default Home;