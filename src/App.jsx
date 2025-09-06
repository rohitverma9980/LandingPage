

import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import WhySection from './components/WhySection';
import Program from './components/Program';
import Featuers from './components/Featuers';
import Footer from './components/Footer';
import PricingPlans from './components/PricingPlans';
import ComparisonTable from './components/ComparisonTable';


function App() {
  return (
    <div>
      <Header />
      <Home/>
      <WhySection/>
      <Program/>
      <Featuers/>
      <ComparisonTable/>
      <PricingPlans/>

    <Footer/>
    </div>
  );
}

export default App;