// Version 1 (clean white, ink and WhatsApp green). Only the navbar and hero
// load up front; later sections download their code when the visitor scrolls
// near them (LazySection).
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import { useSmoothScroll } from '../common/hooks/useSmoothScroll'
import HeroCover from './components/HeroCover'
import V1Masthead from './components/V1Masthead'

const ShopByPet = lazy(() => import('./components/ShopByPet'))
const MeetOurPets = lazy(() => import('./components/MeetOurPets'))
const FoodFinder = lazy(() => import('./components/FoodFinder'))
const Bestsellers = lazy(() => import('./components/Bestsellers'))
const CareServices = lazy(() => import('./components/CareServices'))
const WhyTrustUs = lazy(() => import('./components/WhyTrustUs'))
const PetParentStories = lazy(() => import('./components/PetParentStories'))
const VisitDelivery = lazy(() => import('./components/VisitDelivery'))
const ContactFooter = lazy(() => import('./components/ContactFooter'))

function LandingV1() {
  useSmoothScroll()

  return (
    <div className="bg-white">
      <V1Masthead />
      <main>
        <HeroCover />
        <LazySection id={SECTION_IDS.pets} space="min-h-[860px] lg:min-h-svh">
          <ShopByPet />
        </LazySection>
        <LazySection id={SECTION_IDS.meet} space="min-h-[820px] lg:min-h-[600px]">
          <MeetOurPets />
        </LazySection>
        <LazySection id={SECTION_IDS.food} space="min-h-[1100px] lg:min-h-[600px]">
          <FoodFinder />
        </LazySection>
        <LazySection id={SECTION_IDS.shop} space="min-h-[820px] lg:min-h-[600px]">
          <Bestsellers />
        </LazySection>
        <LazySection id={SECTION_IDS.care} space="min-h-[1400px] lg:min-h-[600px]">
          <CareServices />
        </LazySection>
        <LazySection id={SECTION_IDS.trust} space="min-h-[1300px] lg:min-h-[600px]">
          <WhyTrustUs />
        </LazySection>
        <LazySection id={SECTION_IDS.stories} space="min-h-[1000px] lg:min-h-[600px]">
          <PetParentStories />
        </LazySection>
        <LazySection id={SECTION_IDS.visit} space="min-h-[1000px] lg:min-h-[600px]">
          <VisitDelivery />
        </LazySection>
      </main>
      <LazySection id={SECTION_IDS.contact} space="min-h-[1100px] lg:min-h-[800px]">
        <ContactFooter />
      </LazySection>
    </div>
  )
}

export default LandingV1
