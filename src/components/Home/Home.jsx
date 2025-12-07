import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/hero'
import Category from '../Category/category'
import Values from '../Values/Values'
import Products from '../products/products'
import Discount from '../Discount/Discount'
import Process from '../process/Process'
import Testimonials from '../Testimonials/Testimonials'
import Footer from '../Footer/Footer'
import Layout from '../Layout/Layout'


const Home = () => {
  return (
    <div>
      
      <Hero/>
      <Category/>
      <Values/>
      <Products/>
      <Discount/>
      <Process/>
      <Testimonials/>
     

    </div>
  )
}

export default Home
