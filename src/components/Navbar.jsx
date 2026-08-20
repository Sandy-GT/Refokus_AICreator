import logo from '../assets/logo.png'
import Button from '../components/Button'

const Navbar = () => {
    return (
        <div className='max-w-5xl mx-auto py-4 flex justify-between border-b border-b-[#FFFFE3]'>
            <div className="n-left flex items-center">
                <img className='h-8 object-cover overflow-hidden' src={logo} alt="Logo" />
                <div className='flex gap-12 text-sm ml-20'>
                    {['Home', 'Work', 'Culture', '', 'News'].map((elem, index) => (
                        elem.length === 0 ? <span className='inline-block w-1 h-7 bg-zinc-800' /> : (
                            <a key={index} href="#" className='font-regular hover:text-green-400 transition-colors'>
                                {elem === '1' && <span className='inline-block w-1 h-1 rounded-full bg-green-500' />}
                                {elem}
                            </a>
                        )
                    ))}
                </div>
            </div>
            <div className='w-30 h-7 py-1 px-1 rounded-2xl bg-[#FFFFE3] flex items-center justify-center gap-1.5'>
                <Button />
            </div>
        </div>
    )
}

export default Navbar