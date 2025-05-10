"use client";
import AboutOneLink from '@/components/startup-interest/AboutOneLink';
import HeroSection from '@/components/startup-interest/HeroSection'
import OnboardingForm from '@/components/startup-interest/OnboardingForm';
import OneLinkFeature from '@/components/startup-interest/OneLinkFeature';
import SimpleStep from '@/components/startup-interest/SimpleStep';
import React from 'react'

const page = () => {
  return (
    <div>
      <HeroSection />
      <SimpleStep />
      <AboutOneLink />
      <OneLinkFeature/>
      <OnboardingForm/>
    </div>
  )
}

export default page
