
const Stripe = () => {
    let Value = [
        {url: "https://cdn.brandfetch.io/idARbzjU7f/theme/light/logo.svg?c=1dxbfHSJFAPEGdCLU4o5B", count: 48},
        {url: "https://cdn.brandfetch.io/id4knLKYsV/theme/light/logo.svg?c=1dxbfHSJFAPEGdCLU4o5B", count: 2},
        {url: "https://cdn.brandfetch.io/idQRKGzgK7/w/1192/h/256/theme/light/idHod3nu_U.png?c=1dxbfHSJFAPEGdCLU4o5B", count: 11},
        {url: "https://cdn.brandfetch.io/idARbzjU7f/theme/light/logo.svg?c=1dxbfHSJFAPEGdCLU4o5B", count: 48},
        {url: "https://cdn.brandfetch.io/id4knLKYsV/theme/light/logo.svg?c=1dxbfHSJFAPEGdCLU4o5B", count: 2},
        {url: "https://cdn.brandfetch.io/idQRKGzgK7/w/1192/h/256/theme/light/idHod3nu_U.png?c=1dxbfHSJFAPEGdCLU4o5B", count: 12}
    ]

  return (
    <div className="w-[100/6] h-11 border-zinc-800 flex flex-wrap">
        {Value.map((item, index) => (
            <div key={index} className={`w-56 h-full gap-10 flex items-center justify-between ${index === 0 ? 'border-none' : 'border-l-2'} border-zinc-800 px-5`}>
                <img src={item.url} alt={`Logo ${index}`} className="h-6 w-20 text-white" />
                <span className="ml-2 text-sm">{item.count}</span>
            </div>
        ))}
    </div>
  )
}

export default Stripe