import "./DisplayPlants.css"
import AddToCart from "./AddToCart"


function DisplayPlants ({plants, addPlant}){
    return(
        <div>
            <h1>Proper Plants Store</h1>
        <ul>
            {plants.map(plant => (
                <li key={plant.id}>
                    <span>{plant.image}</span>
                    <span>{plant.name}</span>
                    <AddToCart plant={plant} addPlant={addPlant}/>

                </li>
            ))}
        </ul>
        </div>
    )
}

export default DisplayPlants;