import React from 'react'
import Hero from '../componets/Hero'
import HomeCard from'../componets/HomeCard'
import JobListings from '../componets/Jobs_listings'
import ViewAllJobs from '../componets/ViewAllJobs'
const HomePage = () => {
  return (
    <>
    <Hero/>
    <HomeCard/>
    <JobListings isHome = {true}/>
    <ViewAllJobs/>
    
    </>
  );
}

export default HomePage