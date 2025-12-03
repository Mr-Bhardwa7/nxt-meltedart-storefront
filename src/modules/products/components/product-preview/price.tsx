"use client"

import { Text, clx } from "@medusajs/ui"
import { VariantPrice } from "types/global"

export default function PreviewPrice({
  price,
  className,
}: {
  price: VariantPrice
  className?: string
}) {
  const hasDiscount = price.price_type === "sale" && price.original_price

  return (
    <div className={clx("flex items-center gap-2", className)}>
      {hasDiscount && (
        <Text className="text-sm text-ui-fg-muted font-medium line-through">
          {price.original_price}
        </Text>
      )}
      <Text className="text-sm text-ui-fg-subtle font-medium">
        {price.calculated_price}
      </Text>
      {hasDiscount && price.percentage_diff && (
        <Text className="text-xs text-ui-fg-interactive font-semibold">
          -{price.percentage_diff}
        </Text>
      )}
    </div>
  )
}