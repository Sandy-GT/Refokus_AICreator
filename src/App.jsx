import Navbar from './components/Navbar'
import Work from './components/Work'
import Stripes from './components/Stripes'
import Products from './components/Products'
import Marquees from './components/Marquees'
import Cards from './components/Cards'
import Footer from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';
import { useEffect } from 'react'


const App = () => {
  useEffect(() => {
    const scroll = new LocomotiveScroll();
    return () => scroll.destroy();
  }, []);

  return (
    <div className="bg-[#0F0F0F] w-full min-h-screen font-[Satoshi_variable] text-[#FFFFE3]">
      <Navbar />
      <Work />
      <Stripes />
      <Products/>
      <Marquees />
      <Cards />
      <Footer />
    </div>
  )
}

export default App