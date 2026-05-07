import { useEffect, useState } from "react";
import Product from "./Product";

const App=()=>{

  let[products,setProducts]=useState([]);
  let[search,setSearch]=useState("");
  let[Fproducts,setFproducts]=useState([]);

  let[id,setId]=useState("");
  let[title,setTitle]=useState("");
  let[price,setPrice]=useState("");
  let[description,setDescription]=useState("");
  let[category,setCategory]=useState("");
  let[image,setImage]=useState("");

  const handleId=(e)=>{setId(e.target.value)}
  const handleTitle=(e)=>{setTitle(e.target.value)}
  const handlePrice=(e)=>{setPrice(e.target.value)}
  const handleDesc=(e)=>{setDescription(e.target.value)}
  const handleCategory=(e)=>{setCategory(e.target.value)}
  const handleImg=(e)=>{setImage(e.target.value)}
  
  const handleSearch=(e)=>{
    setSearch(e.target.value)
  }
  const handleAdd=()=>{
    setProducts([...products, { id, title, price, description, image, category }]);
  }
  useEffect(()=>
{
       setFproducts(products.filter((item)=> item.category.toLowerCase().includes(search.toLowerCase())));
},[search])
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products").then((res)=>res.json()).then((res)=>
    setProducts(res)).catch((err)=>console.log(err));
  },[])

   const remove=(id)=>
     {
     setProducts ( products.filter((p)=>
     { 
          if(p.id!==id)
          {
               return p;
          }
     }))         
        }

        const update=(id,price)=>{
         setProducts ( products.map((p)=>
     { 
          if(p.id===id)
          {
            return { ...p, price: price };
          }
          return p;
        }))  
        }

  return(<>
     
<div className="d1">
 
  <h2>Product Form</h2>
 
  <label>ID</label><br/>
  <input type="number" placeholder="Enter id" onChange={handleId} />
  <br/><br/>
 
  <label>Title</label><br/>
  <input type="text" placeholder="Enter title" onChange={handleTitle} />
  <br/><br/>
 
  <label>Price</label><br/>
  <input type="number" placeholder="Enter price" onChange={handlePrice}/>
  <br/><br/>
 
  <label>Description</label><br/>
  <textarea placeholder="Enter description" onChange={handleDesc}></textarea>
  <br/><br/>
 
  <label>Image</label><br/>
  <input type="text" placeholder="Enter image url" onChange={handleImg}/>
  <br/><br/>
 
  <label>Category</label><br/>
  <input type="text" placeholder="Enter category" onChange={handleCategory} />
  <br/><br/>
 
  <button onClick={handleAdd}>Add Product</button>
 
</div>

    <input type="text" placeholder="Enter a category to be searched" onChange={handleSearch}/>
    {search}
{
   search.length>0?Fproducts.map((p)=>  <Product     id={p.id} title={p.title} price={p.price} description={p.description} image={p.image} category={p.category} remove={remove} update={update}/>  ):
    products.map((temp)=>  <Product id={temp.id}  title= {temp.title} price={temp.price} description= {temp.description} image={temp.image} category={temp.category} remove={remove} update={update}/> )
    
  } 
 
</>)
}
export default App;
