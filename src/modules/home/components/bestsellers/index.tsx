import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import Product from "@modules/products/components/product-preview"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type BestsellersProps = {
  countryCode: string
}

export default async function Bestsellers({ countryCode }: BestsellersProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  // Get bestseller products
  const { response } = await listProducts({
    queryParams: {
      region_id: region.id,
      limit: 3,
      is_giftcard: false,
    },
    countryCode,
  })

  const products = response.products

  if (!products.length) {
    return null
  }

  return (
    <div className="py-20 bg-white">
      <div className="content-container">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-serif text-gray-900">Shop Our Bestsellers</h2>
          <LocalizedClientLink href="/products" className="flex items-center text-amber-600 hover:text-amber-700 font-medium">
            SHOP ALL
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </LocalizedClientLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Product key={product.id} product={product} region={region} />
          ))}
        </div>
      </div>
    </div>
  )
}
