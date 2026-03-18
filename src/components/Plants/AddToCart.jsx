function AddToCart({plant, addPlant}) {
    return (
        <button onClick={() => addPlant(plant)}>
            Add to Cart
        </button>
    )
}

export default AddToCart

//this handles the react eventlistener and sents the plant to the cart. 
//onClick calls addPlant when the button is clicked