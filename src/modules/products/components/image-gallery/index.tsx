"use client"

import { HttpTypes } from "@medusajs/types"
import { Container } from "@medusajs/ui"
import Image from "next/image"
import { useState } from "react"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  
  if (!images || images.length === 0) {
    return null
  }


  return (
    <div className="flex flex-row gap-2">
      {/* Thumbnail Column */}
      <div className="flex flex-col gap-2 w-16 max-sm:w-10 shrink-0">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setSelectedImageIndex(index)}
            className={`aspect-[64/85] object-cover object-top w-full cursor-pointer border-b-2 transition-colors ${
              selectedImageIndex === index
                ? "border-ui-fg-base"
                : "border-transparent hover:border-ui-fg-muted"
            }`}
          >
            <Image
              src={image.url}
              alt={`Product thumbnail ${index + 1}`}
              width={64}
              height={85}
              className="w-full h-full object-cover object-top"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1">
        <div className="relative w-full aspect-[750/800]">
          <Image
            src={images[selectedImageIndex]?.url || "/placeholder.png"}
            alt="Product"
            fill
            className="object-top object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 60vw"
          />
        </div>
      </div>
    </div>
  )
}

export default ImageGallery
