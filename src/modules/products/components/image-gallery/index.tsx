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
    <div className="flex gap-4">
      {/* Thumbnail images on the left */}
      <div className="flex flex-col gap-2 w-20">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setSelectedImageIndex(index)}
            className={`relative w-full aspect-square overflow-hidden border-2 rounded ${
              selectedImageIndex === index 
                ? 'border-orange-500' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {!!image.url && (
              <Image
                src={image.url}
                alt={`Product thumbnail ${index + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            )}
          </button>
        ))}
      </div>
      
      {/* Main product image */}
      <div className="flex-1">
        <Container className="relative aspect-square w-full overflow-hidden bg-white border border-gray-200">
          {!!images[selectedImageIndex]?.url && (
            <Image
              src={images[selectedImageIndex].url}
              priority={selectedImageIndex <= 2}
              className="absolute inset-0 object-contain"
              alt={`Product image ${selectedImageIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
        </Container>
      </div>
    </div>
  )
}

export default ImageGallery
