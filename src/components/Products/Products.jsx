import React, { useState } from "react"
import Heading from "../Heading/Heading"
import ProductList from "../ProductList/ProductList"
import Cards from "../cards/Cards";
import { Link } from "react-router-dom";


const products = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setActiveTab]= useState('All');

  let filteritems = activeTab === "All" ? ProductList : ProductList.filter(product => product.category === activeTab);

  const randerCards = filteritems.slice(0,8).map(product=>{
    return(
      < Cards image={product.image}  name={product.name} price={product.price}/>
    )
})


  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" Heading="Products" />
        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {
            categories.map(category=>{
            return(
              <button key={category} 
              className={`px-5 py-2 text-lg rounded-lg cursor-pointer ${activeTab === category ? 'bg-orange-500 text-white' : 'bg-zinc-100'}`} 
              onClick={()=>setActiveTab(category)}>
                { category }
              </button>
            )
            })
          }
          </div>
          {/* Product Listing */}
          <div className='grid grid-col-1 md:grid-cols-4 gap-9 mt-20'>
            {randerCards}
          </div>
          <div className="mt-15 mx-auto w-fit">
             <Link
                        to="/all"
                        className="bg-orange-500 text-white px-8 py-3  rounded-lg md:text-lg text-md hover:scale-105 hover:bg-orange-600 transition-all duration-300 cursor-pointer"
                      >
                        View All
                      </Link>
          </div>
      </div>
    </section>
  )
}

export default products

