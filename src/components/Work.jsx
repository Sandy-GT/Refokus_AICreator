import { useState } from 'react'
import { useMotionValueEvent, useScroll } from "motion/react"

const Work = () => {
    const [images, setImages] = useState([
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6907b86ee1d9f9874214c5d4_Case-Study-caseStudy-thumbnail_A-16_9.png", top: "50%", left: "50%", isActive: false },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/69134f698821bc458be7c318_Case-Study-thumbnail_4_3%20B.png", top: "66%", left: "47%", isActive: false },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/69e78ee91374470860b60e1e_Case-Study-thumbnail_4_3%20A.png", top: "60%", left: "52%", isActive: false },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6697d8846629f4e91cbfc152_Cula%20-%204%203.webp", top: "51%", left: "49%", isActive: false },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6697d86a8a9b4a0505553454_Arqitel%20-%204%203.webp", top: "60%", left: "53%", isActive: false },
    ])
 
    const { scrollYProgress } = useScroll();

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        setImages((currentImages) => currentImages.map((elem, key) => {
            if (latest*100 > 1.8 * (key + 1)) {
                return { ...elem, isActive: true };
            }
            return { ...elem, isActive: false };
        }));
    });

    return (
        <div className='w-full mt-5'>
            <div className='relative max-w-5xl mx-auto text-center select-none leading-none tracking-tight'>
                <h1 className='text-[30vw] font-medium'>work</h1>
                <div className='absolute w-full h-full top-0'>
                    {images.map((elem) => elem.isActive && (
                        <img className='absolute w-60 translate-x-[-50%] translate-y-[-50%]' style={{ top: elem.top, left: elem.left }} src={elem.url} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Work