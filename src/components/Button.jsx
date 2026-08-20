import { MdKeyboardDoubleArrowRight } from "react-icons/md";


const Button = ({title = "Get Started", color = "text-black"}) => {
    return (
        <div className={`w-fit h-full ${color} text-center font-semibold flex items-center gap-2`}>
            {title}
            <MdKeyboardDoubleArrowRight />
        </div>
    )
}

export default Button