import { motion } from 'framer-motion'

const Marquee = ({ imageurls, direction }) => {
  return (
    <div className="w-full flex overflow-hidden">
      <motion.div className='flex shrink-0 gap-30 py-5 pr-40'
        initial={{ x: direction === "left" ? "-100%" : "0" }}
        animate={{ x: direction === "left" ? "0" : "-100%" }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>
        {imageurls.map((url, index) => (
          <img key={index} src={url} alt={`Marquee ${index}`} className='w-25 h-25 object-contain' />
        ))}
      </motion.div>
      <motion.div className='flex shrink-0 gap-30 py-5 pr-40'
        initial={{ x: direction === "left" ? "-100%" : "0" }}
        animate={{ x: direction === "left" ? "0" : "-100%" }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}>
        {imageurls.map((url, index) => (
          <img key={index} src={url} alt={`Marquee ${index}`} className='w-25 h-25 object-contain' />
        ))}
      </motion.div>
    </div>
  )
}

export default Marquee