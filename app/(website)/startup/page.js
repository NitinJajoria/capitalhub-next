"use client";
import React from 'react'
import Home from '@/components/StartUpLendingPage/COMPONENTS/Home/Home'
import Process from '@/components/StartUpLendingPage/COMPONENTS/Process/Process'
import Deals from '@/components/StartUpLendingPage/COMPONENTS/Deals/Deals'
import "./style.css"

const StartUpLandingPage = () => {
  return (
    <div className='hom-container'>
      <Home/>
      <Process/>
      <Deals/>
    </div>
  )
}

export default StartUpLandingPage