import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeaFood from '../../assets/Seafood-banner.jpg'


const SeaFood = () => {
  return (
    <div>
   <CategoryPage title="Meat & SeaFood" BgImage={BgSeaFood} categories={['Meat','SeaFood']}/>
    </div>
  )
}

export default SeaFood
