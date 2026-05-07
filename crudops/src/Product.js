import "./App.css"
const Product=({id,title,price,description,image,category,remove,update})=>{
    let newPrice;

    const handlenewPrice=(e)=>{
        newPrice = e.target.value
    }
    return(<div className="d1">
        <h1>{id}</h1>
        <h2>{title}</h2>
        <h3>Price:{price}</h3>
        <h3>Description:{description}</h3>
        <h3>Category: {category}</h3>
        <img src={image}/>

        <button onClick={()=>remove(id)}>Remove</button>
         <input
                type="number"
                placeholder="Enter new price"
                onChange={handlenewPrice}
            />

        <button onClick={()=>update(id,newPrice)}>Update</button>

    </div>)
}
export default Product;