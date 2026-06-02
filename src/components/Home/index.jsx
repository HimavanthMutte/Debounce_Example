import {Link} from "react-router-dom"
import {useState , useEffect} from "react"


const Home = () =>{
    const [ productsData , setProductsData] = useState([])
    const [ searchIp , setSearchIp] = useState("")
    const [ debouncedValue , setDebouncedValue ] = useState("")

    useEffect(()=>{
        const fetchData = async() =>{
            setDebouncedValue(searchIp)
        }
        const timer = setTimeout(fetchData,1000)

        return ()=>{
            clearTimeout(timer)
        }
    },[searchIp])

    useEffect(()=>{
        const fetchData = async() =>{
            const response = await fetch(`https://dummyjson.com/products/search?q=${debouncedValue}`)
            const data = await response.json()
            setProductsData(data.products)
            console.log("debounced")
        }
        fetchData()
    },[debouncedValue])

    return(
        <div className="min-h-screen flex flex-col">
            <div className="flex mt-5 flex-row justify-center">
                <input type="text" placeholder="Search for Category.." className="py-2 px-4 placeholder-slate-400 bg-white border border-1 rounded-md border-slate-300 focus:ring-offset-1 focus:ring-3 outline-none focus:ring-blue-500 shadow-xl" value={searchIp} onChange={(e)=>setSearchIp(e.target.value)} />
            </div>
            <ul className="grid grid-cols-3 gap-5 mt-5 w-[700px] list-none list-items-container border border-1 grow">
                {productsData.map(product=>{
                    return (
                        <li key={product.id} className="border border-1 border-green-500">
                            <h1>{product.title}</h1>
                            <p>{product.desc}</p>
                            <p>{product.price}</p>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Home