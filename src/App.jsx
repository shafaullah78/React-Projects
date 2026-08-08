import "./App.css"

import React from 'react'
import Navbar from './components/Navbar'
import CardSection from './components/CardSection'
import Footer from './components/Footer'


const App = () => {
  return (

    <div className='app-layout'>

      <Navbar />

      <main className='content'>

        <CardSection />

      </main>

      <Footer />

    </div>

  )

}

export default App