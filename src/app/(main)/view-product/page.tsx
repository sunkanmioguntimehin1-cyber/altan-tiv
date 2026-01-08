import BackHeader from '@/_components/BackHeader';
import { CategoriesHeader } from '@/_components/dashboardComp/CategoriesHeader'
import { Header } from '@/_components/dashboardComp/Header'
import NewsLetter from '@/_components/NewsLetter';
import ViewProductDetails from '@/_components/ViewProductDetails';
import React from 'react'

const ViewProduct = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <CategoriesHeader />
      <BackHeader />
      <ViewProductDetails />
      <NewsLetter />
    </div>
  );
}

export default ViewProduct
