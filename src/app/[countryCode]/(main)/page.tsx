import { Metadata } from "next"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import Features from "@modules/home/components/features"
import CategoryGrid from "@modules/home/components/process"
import Bestsellers from "@modules/home/components/bestsellers"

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
      <CategoryGrid />
      <Bestsellers countryCode={countryCode} handle="new-arrival" />
      {/* <FeaturedProducts collections={collections} region={region} /> */}
      <Features />
      <Bestsellers countryCode={countryCode} handle="personalized-collection" />
      <Bestsellers countryCode={countryCode} handle="corporate-collection" />
    </>
  )
}
