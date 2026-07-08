import React from 'react'
import Header from "../components/Layout/Header"
import Hero from "../components/Route/Hero/Hero"
import Catagories from "../components/Route/Catagories/Catagories";
import BestDeals from "../components/Route/BestDeals/BestDeals.jsx";
import FeatureProduct from "../components/Route/FeatureProduct/FeatureProduct"
import Events from "../components/Events/Events.jsx"
import Sponsored from "../components/Route/Sponsored.jsx"
import Footer from "../components/Layout/Footer.jsx"

export default function HomePage() {
  return (
    <div className='bg-purple-100'>
      <Header activeHeading={1}/>
      <Hero/>
      <Catagories/>
      <BestDeals/>
      <Events/>
      <FeatureProduct/>
      <Sponsored/>
      <Footer/>
    </div>
  )
}
