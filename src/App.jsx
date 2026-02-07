import { useEffect,useState} from "react";
import axios from "axios"
import Product from "./Product";
import './index.css'
function App() {
const [product,setProduct]=useState([]);
const [page,setPage]=useState(0);
let PAGE_LIMIT=10;
let productsLength=product.length;
console.log(productsLength)
let noofPages=Math.ceil(productsLength/PAGE_LIMIT);
let start=(page-1)*PAGE_LIMIT;
let end=page*PAGE_LIMIT;
const pageNumbers = [];
for (let i = 1; i <= noofPages; i++) {
  pageNumbers.push(i);
}

const fetchApi=async()=>{
  try {
    let response=await axios.get("https://dummyjson.com/products");
    console.log(response.data);
    setProduct(response.data.products);
  } catch (error) {
    console.log(error);
  }
}

useEffect(()=>{
fetchApi();
},[])

//const [pages,setPages]=useState(0);


  return (

    <div>
        <h1>Pagination</h1>
      <div class="product-container">
        {
          product.slice(start,end).map(function(pro){
            return <Product class="product" key={pro.id} title={pro.title} image={pro.thumbnail}/>
          })
        }
      </div>
       <div class="pagination-container">
       {
        pageNumbers.map(function(pgno){
         return <span class="inside" key={pgno} onClick={()=>{setPage(pgno)}}> {pgno}</span>
        })
      }
        </div>
    </div>
    
      
  )
}

export default App
