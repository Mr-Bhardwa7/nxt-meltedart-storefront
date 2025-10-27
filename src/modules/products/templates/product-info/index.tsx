import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info" className="space-y-4">
      {/* Brand/Collection link */}
      {product.collection && (
        <LocalizedClientLink
          href={`/collections/${product.collection.handle}`}
          className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
        >
          Visit the {product.collection.title} Store
        </LocalizedClientLink>
      )}
      
      {/* Product title */}
      <Heading
        level="h1"
        className="text-2xl font-normal text-gray-900 leading-tight"
        data-testid="product-title"
      >
        {product.title}
      </Heading>

      {/* Rating section */}
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-yellow-400 text-lg">★</span>
          ))}
        </div>
        <span className="text-blue-600 hover:underline cursor-pointer text-sm">
          4.5 out of 5 stars
        </span>
        <span className="text-gray-500 text-sm">(1,000+ ratings)</span>
      </div>

      {/* Price section */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-normal text-gray-900">₹249</span>
        <span className="text-lg text-gray-500 line-through">₹299</span>
        <span className="text-sm text-green-600">Save ₹50 (17%)</span>
      </div>

      {/* Key features */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900">About this item</h3>
        <ul className="space-y-1 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            100% Natural Wax & Lead Free Wick
          </li>
          <li className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            Upto 32Hrs of Clean Burning
          </li>
          <li className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            Non-Toxic Candles
          </li>
          <li className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            Premium Quality Fragrance Oils
          </li>
          <li className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            Perfect for Gifting
          </li>
          <li className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            Made in India
          </li>
        </ul>
      </div>

      {/* Product description */}
      <Text
        className="text-sm text-gray-700 whitespace-pre-line"
        data-testid="product-description"
      >
        {product.description}
      </Text>
    </div>
  )
}

export default ProductInfo
