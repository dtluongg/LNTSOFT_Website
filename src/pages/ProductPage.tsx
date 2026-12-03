import Categories from '@/components/viewOfProductPage/Categories'
import CTA from '@/components/viewOfProductPage/CTA'
import Features from '@/components/viewOfProductPage/Features'
import Hero from '@/components/viewOfProductPage/Hero'
import React from 'react'

function ProductPage() {
  return (
    <div>
      <Hero/>
      <Features/>
      <Categories/>
      <CTA/>
    </div>
  )
}

export default ProductPage