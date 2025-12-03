import { Text } from "@medusajs/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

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
    product: product,
  })

  return (
    <div className="group relative bg-white rounded-2xl shadow-sm overflow-hidden border-2 border-y-[rgb(var(--color-accent))]">
      <LocalizedClientLink 
        href={`/products/${product.handle}`} 
        className="block"
      >
        <div className="aspect-[3/4] bg-ui-bg-subtle w-full overflow-hidden">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="full"
            isFeatured={isFeatured}
            className="w-full h-full object-cover object-top group-hover:scale-110 transition-all duration-700"
          />
        </div>
      </LocalizedClientLink>
      
      <div className="p-4 relative">
        {/* Action Buttons - Hidden on desktop, shown on hover */}
        <div className="flex flex-wrap justify-between gap-2 w-full absolute px-4 pt-3 z-10 transition-all duration-500 left-0 right-0 group-hover:bottom-20 lg:bottom-5 lg:opacity-0 lg:bg-white lg:group-hover:opacity-100 max-lg:bottom-20 max-lg:py-3 max-lg:bg-white/60">
          <button 
            type="button" 
            title="Add to wishlist" 
            className="bg-transparent outline-0 border-0 cursor-pointer hover:scale-110 transition-transform"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
            </svg>
          </button>
          <button 
            type="button" 
            title="Add to cart" 
            className="bg-transparent outline-0 border-0 cursor-pointer hover:scale-110 transition-transform"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>

        {/* Product Info */}
        <div className="z-20 relative bg-white">
          <LocalizedClientLink 
            href={`/products/${product.handle}`}
            className="block"
          >
            <Text className="text-[15px] font-semibold text-ui-fg-base truncate">
              {product.title}
            </Text>
          </LocalizedClientLink>
          
          <div className="mt-2">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
      </div>
    </div>
  )
}