import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts) {
    return null
  }

  return (
    <div className="content-container py-16 small:py-24">
      <div className="flex flex-col small:flex-row justify-between items-start small:items-center mb-12 gap-4">
        <div>
          <Text className="text-3xl small:text-4xl font-light text-[#2C2C2C] mb-2">
            {collection.title}
          </Text>
          <p className="text-[#737373] text-base">Handpicked collection of our finest candles</p>
        </div>
        <InteractiveLink 
          href={`/collections/${collection.handle}`}
          className="text-[#A8B5A0] hover:text-[#8fa088] font-medium flex items-center gap-2 group"
        >
          View all
          <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </InteractiveLink>
      </div>
      
      <ul className="grid grid-cols-1 xsmall:grid-cols-2 small:grid-cols-3 medium:grid-cols-4 gap-8 small:gap-10">
        {pricedProducts &&
          pricedProducts.map((product) => (
            <li key={product.id} className="animate-fade-in-top">
              <ProductPreview product={product} region={region} isFeatured />
            </li>
          ))}
      </ul>
    </div>
  )
}
