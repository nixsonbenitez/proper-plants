import CartListItem from "./CartListItem"

function CartList ({cart, cartChange, removePlant}){
    return(
        <div>
            <h2>Cart</h2>
        <ul>
            {cart.map(plant=> (
                <li key={plant.id}>
                    <CartListItem plant={plant} cartChange={cartChange} removePlant={removePlant}/>
                </li>
            ))}
        </ul>
        {cart.length > 0 && (
        <button className="checkout-btn">Checkout</button>
        )}
        </div>
    )
}

export default CartList;

// this puts the plant in the cart and calls the id to which plant was added