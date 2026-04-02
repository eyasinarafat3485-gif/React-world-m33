// import React, { useState } from 'react';

import { useState } from "react";

const Counrty = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    // console.log(country.area.area)
    // console.log(handleVisitedCountries);

    const [visited, setVisited] = useState(false);

    const handleVisited=()=>{
        // console.log('btn click')
        setVisited(!visited)
        handleVisitedCountries(country);
        
    }
    // const handleVisited= ()=>{
        // setVisited(true)

        //** syestem (1) -------------------
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }

        //** syestem (2) ternary syestem --------
        // setVisited (visited ? false : true);
        
        // ** syestem (3) -----------------------
    //     setVisited(!visited)
    // }

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png}  alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            {/* <h4>Currencies: {country.currencies.currencies.name}</h4> */}
            <h4>Capital: {country.capital.capital}</h4>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area >30000 ? "Big Country" : 'Small Country'}</p>
            <button onClick={handleVisited}> {visited ? 'Visited' : 'Not Visited'}</button>
            <button onClick={()=>{handleVisitedFlags(country.flags.flags.png)}}>Add Visited Flag</button>
        </div>
    );  

};

export default Counrty;



/** CSS-----
 * 1. inline css (style object)
 * 2. 
 */
