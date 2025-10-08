import CategoryFilter from '@/components/category/CategoryFilter'
import CategoryHeader from '@/components/category/CategoryHeader'
import ProductListingPage from '@/components/category/ProductListingPage'
import React from 'react'

const page = () => {
  return (
    <>
      <CategoryHeader />
      <div className='px-2 lg:max-w-11/12 mx-auto'>
          
          <ProductListingPage />
      </div>
    </>
  )
}

export default page
