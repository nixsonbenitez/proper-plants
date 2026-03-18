import "./DisplayPlants.css"
import AddToCart from "./AddToCart"


function DisplayPlants ({plants, addPlant, search, setSearch}){
    return(
        <div>
            <h1>Proper Plants Store</h1>
            <input
            type="text"
            placeholder="Search for plants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}/>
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