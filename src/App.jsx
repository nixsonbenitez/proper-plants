import {useState} from "react"
import "./App.css"
import PLANTS from "./data"
import CartList from "./components/Cart/CartList"
import DisplayPlants from "./components/Plants/DisplayPlants"



function App(){
  const[cart, setCart]= useState([])
  //this is extra work from me learning how to create a search bar
  const[search, setSearch] = useState("")

  const filteredPlants = PLANTS.filter(plant=>
    plant.name.toLowerCase().includes(search.toLowerCase())
  )

  

  const addPlant = (plant) => {
    const existingPlant = cart.find (item=> item.id === plant.id)
      if(existingPlant) {
        setCart(cart.map( item =>
        item.id === plant.id
        ? {...item, quantity: item.quantity + 1}
        :item
        ))
      }else{
        setCart([...cart,{...plant, quantity: 1}])
      }
  }

  //addPlant will  use .find to search for the plant id,
  //the if statement is if it was found
  // cart.map will go through every time
  //item.id and the plant.id checks ifs its the one we want and to update it
  // the spread operators copy everyhting and bumps the quantity by 1
  // else if it wasn't found copy the cart

  const removePlant = (plant) =>{
    setCart(cart.filter(item => item.id !== plant.id))
  }

  //With setCart I am filtering it to a new array for every item 
  //whose id is not the one we are removing

  const cartChange = (plant, amount) => {
    const updatedCart = cart.map(item => (
      item.id === plant.id
      ? {...item, quantity: item.quantity + amount}
      : item
    ))
    setCart(updatedCart.filter(item => item.quantity > 0))
  }
  // so we are having this go through every item in the cart and if the ids match the plant
  // we will then have it return a copy of it with the change made 

  return (
    <div className="app-layout">
    <div className="plants-section">
      <DisplayPlants 
      plants={filteredPlants}
      addPlant={addPlant}
      search={search}
      setSearch={setSearch}
      />
    </div>  
    <div className="cart-section">
      <CartList
      cart={cart}
      cartChange={cartChange}
      removePlant={removePlant}
      />
    </div>
    </div>
  )
}
// this will return our addPlant(increment), removePlant(decrement) and cartchange(filters every plant except the ones that reach 0)
//cart passes the current state down to the cart section.
//Plants passing the full plants array to the plants section so it knows how to display

export default App;