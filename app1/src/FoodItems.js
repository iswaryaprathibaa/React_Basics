
import "./App.css"
const FoodItems=({name,category,price,quantity,city})=>{
return(<div className="d1">
    <h1>Name:{name}</h1>
    <h2>Category:{category}</h2>
    <h2>Price:{price}</h2>
    <h2>Quantity:{quantity}</h2>
    <h2>City:{city}</h2>
</div>)
}
export default FoodItems;