"use client"

import Back from "@modules/common/icons/back"
import FastDelivery from "@modules/common/icons/fast-delivery"
import Refresh from "@modules/common/icons/refresh"

import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  return (
    <div className="w-full px-8 lg:px-20">
      {/* Product Information Table */}
      <div className="border-t border-gray-200 pt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Product Information</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Technical Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Brand</span>
                <span className="text-gray-900">{product.collection?.title || 'MeltedArt'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Manufacturer</span>
                <span className="text-gray-900">MeltedArt</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Item Weight</span>
                <span className="text-gray-900">{product.weight ? `${product.weight} g` : '170 g'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Net Quantity</span>
                <span className="text-gray-900">1 Count</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Material</span>
                <span className="text-gray-900">{product.material || 'Natural Wax'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Special Features</span>
                <span className="text-gray-900">Lead Free Wick, Non-Toxic</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Style</span>
                <span className="text-gray-900">Aromatherapy</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Country of Origin</span>
                <span className="text-gray-900">{product.origin_country || 'India'}</span>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">ASIN</span>
                <span className="text-gray-900">B08XYZ123</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Customer Reviews</span>
                <span className="text-gray-900">4.5 out of 5 stars</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Best Sellers Rank</span>
                <span className="text-gray-900">#1 in Candles</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Date First Available</span>
                <span className="text-gray-900">January 1, 2024</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Packer</span>
                <span className="text-gray-900">MeltedArt</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Importer</span>
                <span className="text-gray-900">MeltedArt</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Generic Name</span>
                <span className="text-gray-900">Scented Candle</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Description</h3>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed">
              {product.description || "Experience the perfect blend of relaxation and ambiance with our premium aromatherapy scented candles. Made with 100% natural wax and lead-free wicks, these candles provide up to 32 hours of clean, non-toxic burning. Perfect for creating a calming atmosphere in your home or as a thoughtful gift."}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs
