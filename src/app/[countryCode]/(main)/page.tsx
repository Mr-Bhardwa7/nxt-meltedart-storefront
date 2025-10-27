import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import Features from "@modules/home/components/features"
import Bestsellers from "@modules/home/components/bestsellers"
import Testimonials from "@modules/home/components/testimonials"
import Process from "@modules/home/components/process"
import Newsletter from "@modules/home/components/newsletter"
import InstagramFeed from "@modules/home/components/instagram-feed"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "MeltedArt - Premium Handcrafted Candles",
  description:
    "Discover our collection of handcrafted soy wax candles with natural fragrances. Perfect for creating a cozy atmosphere in your home.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <Features />
      <Bestsellers countryCode={countryCode} />
      <Testimonials />
      <Process />
      <Newsletter />
      <InstagramFeed />
      <div className="py-12">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}
