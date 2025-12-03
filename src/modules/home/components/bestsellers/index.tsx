import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import Product from "@modules/products/components/product-preview"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listCollections } from "@lib/data/collections"

type BestsellersProps = {
  countryCode: string
  handle: string
}

export default async function Bestsellers({ countryCode, handle }: BestsellersProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  const { title, id } = collections.filter(data => data.handle === handle)[0];

  const { response } = await listProducts({
    queryParams: {
      region_id: region.id,
      collection_id: id,
      is_giftcard: false
    },
    countryCode,
  })

  const products = response.products

  if (!products.length) {
    return null
  }

  return (
    <div className="py-12 px-0 md:px-20 lg:px-40 bg-[rgb(var(--color-background))]">
      <div className="content-container">
         <div className="flex justify-between items-center mb-12">
            <div className="flex flex-col items-start">
              <h2 className="text-4xl font-serif text-[rgb(var(--color-accent))] mb-3">
                {title}
              </h2>
              <div className="w-16 h-1 bg-[rgb(var(--color-gold))]"></div>
            </div>
            
            <LocalizedClientLink 
              href={`/collections/${handle}`} 
              className="flex items-center text-[rgb(var(--color-accent))] hover:text-[rgb(var(--color-gold))] font-medium transition-colors"
            >
              VIEW ALL
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </LocalizedClientLink>
          </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {products.map((product) => (
            <Product key={product.id} product={product} region={region} />
          ))}
        </div>
      </div>
    </div>
  )
}
