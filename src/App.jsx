
import React from 'react'
import './App.css'
import Navbare from './Component/Navbare/Navbare'
import HomePage from './Component/HomePage/HomePage'
import Companies from './Component/Companies/Companies'
import Benefits from './Component/Benefits/Benefits'
import Montaine from './Component/Montaine/Montaine'
import BigPicture from './Component/BigPicture/BigPicture'
import ChoseArea from './Component/choseArea/choseArea'
import Table from './Component/Table/Table'
import CreatedBy from './Component/CreatedBy/CreatedBy'
import SucSection from './Component/SucSection/SucSection'
import Rout from './Component/Rout/Rout'
import Contact from './Component/Contact/Contact'
import Footer from './Component/Footer/Footer'
function App() {
  

  return (
<div className="scroll-smooth overflow-hidden">
  <Navbare />
  <HomePage />
  <Companies />
  <Benefits />
  <Montaine />
  <BigPicture />
  <ChoseArea />
  <Table />
  <CreatedBy />
  <SucSection />
  <Rout />
  <Contact />
  <Footer />
</div>

  )
}

export default App
