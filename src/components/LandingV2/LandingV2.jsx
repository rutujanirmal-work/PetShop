// Version 2: a bold red-orange ("flame") hero card with the navbar inside,
// navy ink, sunflower yellow accents and Bricolage Grotesque headlines.
// Sections are added one by one; the hero loads up front.
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import { useSmoothScroll } from '../common/hooks/useSmoothScroll'
import HeroCard from './components/HeroCard'

const ShopByCategory = lazy(() => import('./components/ShopByCategory'))
const MeetOurPets = lazy(() => import('./components/MeetOurPets'))
const FoodWall = lazy(() => import('./components/FoodWall'))
const CareLineup = lazy(() => import('./components/CareLineup'))
const TrustScratch = lazy(() => import('./components/TrustScratch'))
const StoryTags = lazy(() => import('./components/StoryTags'))
const VisitTiles = lazy(() => import('./components/VisitTiles'))
const StickerFooter = lazy(() => import('./components/StickerFooter'))

function LandingV2() {
  useSmoothScroll()

  return (
    <div className="bg-white text-navy-900">
      <main>
        <HeroCard />
        <LazySection id={SECTION_IDS.shop} space="min-h-[1000px] sm:min-h-[900px] lg:min-h-[620px]">
          <ShopByCategory />
        </LazySection>
        <LazySection id={SECTION_IDS.pets} space="min-h-[1100px] lg:min-h-[600px]">
          <MeetOurPets />
        </LazySection>
        <LazySection id={SECTION_IDS.food} space="min-h-[1000px] lg:min-h-[190svh]">
          <FoodWall />
        </LazySection>
        <LazySection id={SECTION_IDS.care} space="min-h-[1000px] lg:min-h-[600px]">
          <CareLineup />
        </LazySection>
        <LazySection id={SECTION_IDS.trust} space="min-h-[900px] lg:min-h-[600px]">
          <TrustScratch />
        </LazySection>
        <LazySection id={SECTION_IDS.stories} space="min-h-[900px] lg:min-h-[600px]">
          <StoryTags />
        </LazySection>
        <LazySection id={SECTION_IDS.visit} space="min-h-[1000px] lg:min-h-[600px]">
          <VisitTiles />
        </LazySection>
      </main>
      <LazySection id={SECTION_IDS.contact} space="min-h-[1200px] lg:min-h-[640px]">
        <StickerFooter />
      </LazySection>
    </div>
  )
}

export default LandingV2
