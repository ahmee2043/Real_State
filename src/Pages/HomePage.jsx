import React from 'react'
import Header from '../Components/Header/Header'
import Footer from '../Components/Footer/Footer'
import PropertyList from '../Components/Homes/PropertyCard'
import Property from '../Components/Properties/Property'
import Choose from '../Components/Choose us/Choose'
import Best_Prop from '../Components/Choose us/Best_Property/Best_Prop'
import ExpertiseSection from '../Components/ExpertiseSection/ExpertiseSection'
import ReviewSection from '../Components/ReviewSection/ReviewSection'
import LogosSection from '../Components/logoSection/LogoSection'
import Article from '../Components/ExpertiseSection/ArticleSection/Article'
import StateNav from '../Components/StateNavigation/StateNav'
import StateAgent from '../Components/StateAgent/StateAgent'

function HomePage() {
  return (
    <div>
    <Header/>
    <PropertyList />
    <Property/>
    <Choose/>
    <Best_Prop/>
    <ExpertiseSection/>
    <ReviewSection/>
    <LogosSection/>
    <Article/>
    <StateNav/>
    <StateAgent/>
    <Footer/>
    </div>
  )
}

export default HomePage
