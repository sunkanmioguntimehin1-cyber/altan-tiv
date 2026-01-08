// "use client";
// import React, { useState } from "react";
// import { Upload } from "lucide-react";

// const VendorCreateProduct = () => {
//   const [productName, setProductName] = useState("Oliva");
//   const [productAmount, setProductAmount] = useState("₦0:00");
//   const [productDescription, setProductDescription] = useState("");
//   const [dragActive, setDragActive] = useState(false);

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       // Handle file upload
//       console.log("File dropped:", e.dataTransfer.files[0]);
//     }
//   };

//   const handleFileInput = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       // Handle file upload
//       console.log("File selected:", e.target.files[0]);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold text-gray-900 mb-8">
//           Add new products
//         </h1>

//         <div className="bg-white rounded-lg shadow-sm p-8">
//           {/* Product Name and Amount Row */}
//           <div className="grid grid-cols-2 gap-6 mb-6">
//             {/* Product Name */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Product name
//               </label>
//               <input
//                 type="text"
//                 value={productName}
//                 onChange={(e) => setProductName(e.target.value)}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//               />
//             </div>

//             {/* Product Amount */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Product Amount
//               </label>
//               <input
//                 type="text"
//                 value={productAmount}
//                 onChange={(e) => setProductAmount(e.target.value)}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//               />
//             </div>
//           </div>

//           {/* Product Description */}
//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Product Description
//             </label>
//             <textarea
//               value={productDescription}
//               onChange={(e) => setProductDescription(e.target.value)}
//               placeholder="Type your description here"
//               rows={6}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
//             />
//           </div>

//           {/* File Upload Area */}
//           <div
//             className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
//               dragActive
//                 ? "border-orange-500 bg-orange-50"
//                 : "border-gray-300 bg-white"
//             }`}
//             onDragEnter={handleDrag}
//             onDragLeave={handleDrag}
//             onDragOver={handleDrag}
//             onDrop={handleDrop}
//           >
//             <div className="flex flex-col items-center">
//               <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
//                 <Upload className="w-6 h-6 text-gray-600" />
//               </div>

//               <div className="mb-2">
//                 <label className="cursor-pointer">
//                   <span className="text-orange-600 font-medium hover:text-orange-700">
//                     Click to upload
//                   </span>
//                   <input
//                     type="file"
//                     className="hidden"
//                     accept=".svg,.png,.jpg,.jpeg,.gif"
//                     onChange={handleFileInput}
//                   />
//                 </label>
//                 <span className="text-gray-600"> or drag and drop</span>
//               </div>

//               <p className="text-sm text-gray-500">
//                 SVG, PNG, JPG or GIF (max. 800x400px)
//               </p>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex justify-end gap-3 mt-8">
//             <button className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
//               Cancel
//             </button>
//             <button className="px-5 py-2.5 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors">
//               Save changes
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VendorCreateProduct;

"use client";
import React, { useState } from "react";
import { Upload } from "lucide-react";
import { useRouter } from "next/navigation";

const VendorCreateProduct = () => {
  const router= useRouter()
  const [productName, setProductName] = useState("Oliva");
  const [productAmount, setProductAmount] = useState("₦0:00");
  const [productDescription, setProductDescription] = useState("");
  const [images, setImages] = useState([null, null, null, null, null]);
  const [dragActiveIndex, setDragActiveIndex] = useState(null);

  const handleDrag = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActiveIndex(index);
    } else if (e.type === "dragleave") {
      setDragActiveIndex(null);
    }
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActiveIndex(null);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImages = [...images];
        newImages[index] = event.target.result;
        setImages(newImages);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInput = (e, index) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImages = [...images];
        newImages[index] = event.target.result;
        setImages(newImages);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index) => {
    const newImages = [...images];
    newImages[index] = null;
    setImages(newImages);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Add new products
        </h1>

        <div className="bg-white rounded-lg shadow-sm p-8">
          {/* Product Name and Amount Row */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Product Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product name
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Product Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Amount
              </label>
              <input
                type="text"
                value={productAmount}
                onChange={(e) => setProductAmount(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Product Description */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Description
            </label>
            <textarea
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
              placeholder="Type your description here"
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
          </div>

          {/* File Upload Area - Multiple Images */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Product Images (Upload up to 5 images)
            </label>
            <div className="grid grid-cols-5 gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative">
                  <div
                    className={`aspect-square border-2 border-dashed rounded-lg overflow-hidden transition-colors ${
                      dragActiveIndex === index
                        ? "border-orange-500 bg-orange-50"
                        : image
                        ? "border-gray-300"
                        : "border-gray-300 bg-gray-50"
                    }`}
                    onDragEnter={(e) => handleDrag(e, index)}
                    onDragLeave={(e) => handleDrag(e, index)}
                    onDragOver={(e) => handleDrag(e, index)}
                    onDrop={(e) => handleDrop(e, index)}
                  >
                    {image ? (
                      // Image Preview
                      <div className="relative w-full h-full group">
                        <img
                          src={image}
                          alt={`Product ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      // Upload Area
                      <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer hover:bg-gray-100 transition-colors">
                        <div className="flex flex-col items-center justify-center p-4">
                          <Upload className="w-8 h-8 text-gray-400 mb-2" />
                          <p className="text-xs text-gray-500 text-center">
                            Click or drag
                          </p>
                        </div>
                        <input
                          type="file"
                          className="hidden"
                          accept=".svg,.png,.jpg,.jpeg,.gif"
                          onChange={(e) => handleFileInput(e, index)}
                        />
                      </label>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              SVG, PNG, JPG or GIF (max. 800x400px per image)
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors" onClick={()=>{
              router.push("/vendor")
            }}>
              Cancel
            </button>
            <button className="px-5 py-2.5 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors">
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorCreateProduct;