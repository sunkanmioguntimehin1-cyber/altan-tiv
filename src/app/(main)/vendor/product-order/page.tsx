// import React from 'react'

// const ProductOrder = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default ProductOrder


import VendorCreateProduct from '@/app/vendorComponents/vendorCreateProduct/VendorCreateProduct';
import VendorLeftSiderbar from '@/app/vendorComponents/vendorDashComp/VendorLeftSiderbar';
import { VendorHeader } from '@/app/vendorComponents/vendorHeader';
import VendorProductOrder from '@/app/vendorComponents/vendorProductOrder/VendorProductOrder';
import React from 'react'

const ProductOrder = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <VendorHeader />
      {/* <CategoriesHeader /> */}
      <section className="flex max-w-[1400px]">
        <div className="hidden lg:block lg:w-80 xl:w-80 shrink-0">
          <VendorLeftSiderbar />
        </div>
        <div className="flex-1 min-w-0 w-full lg:w-auto">
          <VendorProductOrder />
        </div>
      </section>
    </div>
  );
}

export default ProductOrder;
