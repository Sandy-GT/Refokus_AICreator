import Button from './Button'
import { motion } from 'framer-motion'

const Product = ({ data }) => {
  return (
    <>
      {data.map((item, index) => (
        <motion.div whileHover={{ height: '34rem' }} key={index} className={`group relative w-full overflow-hidden text-white ${item.hoverClass || 'hover:bg-transparent'} transition-all duration-300 ease-in-out`}>
          <div className='relative max-w-6xl mx-auto py-10 flex flex-col gap-10'>
            <div className="flex items-start justify-between">
              <h1 className="text-4xl capitalize font-bold">{item.name}</h1>
              <div className="w-1/3">
                <p className="text-sm text-left">{item.description}</p>
                <div className="w-30 text-sm h-6 mt-5 px-2 py-0.5 rounded-full bg-[#FFFFE3]">
                  <Button title="Case Study" />
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute left-0 top-full z-10 flex w-full gap-5 opacity-0 transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
              <img className="w-130 h-80 object-cover overflow-hidden rounded-2xl" src={item.img1} />
              <img className="w-80 h-60 object-cover overflow-hidden rounded-2xl" src={item.img2} />
              <img className="w-80 h-60 object-cover overflow-hidden rounded-2xl" src={item.img3} />
            </div>
          </div>
        </motion.div>
      ))}
    </>
  )
}

export default Product