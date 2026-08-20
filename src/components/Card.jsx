import { FaLongArrowAltRight } from "react-icons/fa";
import Button from './Button'
import { motion } from "framer-motion"

const Card = () => {
    return (
        <div className='w-full h-90 flex gap-5 px-30 py-10 rounded-full'>
            <motion.div whileHover={{ scale: 1.05, backgroundColor: "#ffffe3", color: "#000000" }} className={`w-1/3 bg-[#7443ff] p-3 rounded-2xl flex flex-col justify-between select-none group`}>
                <div className='flex flex-col gap-2'>
                    <div className='flex justify-between items-center text-sm text-zinc-400'>
                        <h4>Up Next: Culture</h4>
                        <FaLongArrowAltRight />
                    </div>
                    <div className='text-lg'>
                        <h3>Who we are <span className='transition-colors duration-500 group-hover:bg-black inline-block w-1.5 h-1.5 ml-1 bg-white rounded-full' /></h3>
                    </div>
                </div>
                <h5 className='text-xs text-zinc-400'>Explore what drives our team.</h5>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, backgroundColor: "#ffffe3", color: "#000000" }} className='w-2/3 p-3 bg-[#7443ff] rounded-2xl relative flex flex-col justify-between select-none'>
                <div className="flex flex-col gap-2">
                    <div className='flex justify-between items-center text-sm text-zinc-400'>
                        <h4>Get in touch</h4>
                        <FaLongArrowAltRight />
                    </div>
                    <div className='text-lg'>
                        <h3>Let's get to it,</h3>
                        <h3>together.</h3>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <div className='flex justify-between items-center'>
                        <h1 className='text-6xl font-bold'>Start a Project</h1>
                    </div>
                    <div  className="text-xs px-3 py-2 rounded-full border w-fit">
                        <Button title="Contact us" color="white" />
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default Card