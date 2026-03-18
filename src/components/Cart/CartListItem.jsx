
function CartListItem ({plant, cartChange, removePlant}){
    return(
        
        <div className ="cart-item">
            <span>{plant.image}</span>
            <span>{plant.name}</span>
            <span>{plant.quantity}</span>
            <span><button onClick={() => cartChange(plant, 1)}>+</button></span>
            <span><button onClick={() => cartChange(plant, -1)}>-</button></span>
        </div>
        
    )
}

export default CartListItem