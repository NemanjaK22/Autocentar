import React from "react";
import Locations from"../components/Locations";
import Cars from "../components/Cars";
import Ponuda from "../pages/Ponuda";

const Home = ({locations, cars}) =>
{
    return(
        <div>
            <h1>Autocentar</h1>
            <p>Dobrodosli u centar za sve vase automobilske kupovine
            </p>
            <Locations locations={locations} />
            <Ponuda cars={cars} />

        </div>

    );
};

export default Home;