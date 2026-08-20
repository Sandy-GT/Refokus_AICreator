import Product from './Product'
 
const Products = () => {
    let products = [
        {hoverClass: "hover:bg-[#F75D00]", img1: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6907b86ee1d9f9874214c5d4_Case-Study-caseStudy-thumbnail_A-16_9.png", img2: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6907b861a46b473c610ace46_Case-Study-caseStudy-thumbnail_4_3.png", img3: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6907b8686c5b3049ddef0c39_Case-Study-caseStudy-thumbnail_4_3-1.png", name: "Arqitel", description: "A web development company that specializes in building custom websites and web applications."},
        {hoverClass: "hover:bg-[#FF5C39]", img1: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/68f12b4434c0e12cf686545c_Case-Study-thumbnail_A-16%3A9-p-1600.png", img2: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/69134f8a9be65cfae6d0b7ad_Case-Study-thumbnail_4_3%20A.png", img3: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/69134f698821bc458be7c318_Case-Study-thumbnail_4_3%20B.png", name: "TTR", description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit."},
        {hoverClass: "hover:bg-[#0B1128]", img1: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/68f2594e70173b438238dd9c_Case-Study-thumbnail_A-16_9.png", img2: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/69e78ee91374470860b60e1e_Case-Study-thumbnail_4_3%20A.png", img3: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/69e78ecd29bec03ebe021b82_Case-Study-thumbnail_4_3%20B.png", name: "YIR 2022", description: "JetBrains is a cutting-edge software vendor specializing in the creation of intelligent development tools, including IntelliJ IDEA – the leading Java IDE, and the Kotlin programming language."},
        {hoverClass: "hover:bg-[#4A576B]", img1: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/666c542528fbb96907cd599c_zoom-03.webp", img2: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6697d8846629f4e91cbfc152_Cula%20-%204%203.webp", img3: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67b4a7b8633ad1695a1091c9_Cula-thumbnail_B-4_3.webp", name: "Yahoo!", description: "Latest news coverage, email, free stock quotes, live scores and video are just the beginning. Discover more every day at Yahoo!"},
        {hoverClass: "hover:bg-[#5355EE]", img1: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/66b37f3457b4b40a7d9d2ea3_arqitel-special-feature-02.webp", img2: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6697d86a8a9b4a0505553454_Arqitel%20-%204%203.webp", img3: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac97539b2b1323a3eb7a01_arqitel-thumbnail_B-4_3.webp", name: "Ongage", description: "Ongage is an email marketing platform that allows you to deliver emails, learn from customers, and optimize behavior at scale. Want to see KPIs going up?"},
    ]
  return (
    <div className="mt-10">
        <Product data={products}/>
    </div>
  )
}

export default Products