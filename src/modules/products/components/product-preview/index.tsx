import { Text } from "@medusajs/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200" data-testid="product-wrapper">
      {/* Product Image Container */}
      <div className="relative aspect-square bg-gray-50">
        {/* Product Image */}
        {product.thumbnail ? (
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-contain p-4"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
          />
        ) : product.images?.[0]?.url ? (
          <Image
            src={product.images[0].url}
            alt={product.title}
            fill
            className="object-contain p-4"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}

        {/* Add to Cart Button - Bottom Right */}
        <div className="absolute -bottom-4 right-4">
          <LocalizedClientLink href={`/products/${product.handle}`}>
            <button className="w-10 h-10 bg-black/80  hover:bg-black rounded-full flex items-center justify-center shadow-lg transition-colors duration-200">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h6.5" />
              </svg>
            </button>
          </LocalizedClientLink>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Price */}
        <div className="mb-2">
          {cheapestPrice && (
            <span className="text-lg font-bold text-gray-900">
              {cheapestPrice.calculated_price}
            </span>
          )}
        </div>

        {/* Product Title */}
        <LocalizedClientLink href={`/products/${product.handle}`}>
          <Text className="text-sm text-gray-700 hover:text-blue-600 transition-colors duration-200" data-testid="product-title">
            {product.title}
          </Text>
        </LocalizedClientLink>
      </div>
    </div>
  )
}
