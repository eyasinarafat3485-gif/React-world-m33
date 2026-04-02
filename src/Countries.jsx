import React, { use, useState } from 'react';
import Counrty from './Counrty';
import './Country.css';
import './Countries.css';

const Countries = ({countriesPromise}) => {
    const [visitedCountries, setVisitedCounteries]= useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);

    const handleVisitedCountries=(country)=>{
        console.log('connected', country);
        const newVisitedCountries=[...visitedCountries, country];
        setVisitedCounteries(newVisitedCountries)
    }

    const handleVisitedFlags=(flag)=>{
        // console.log('visited flags', flag)
        const newVisitedFlags=[...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags)
    }
    
    const countriesData= use(countriesPromise);
    const countries= countriesData.countries;
    // console.log(countries)

    return (
        <div >
            <h2>In the countries: {countries.length}</h2>
            <h4>Total Country Visited: {visitedCountries.length}</h4>
            <h3>Total Visited Flags: {visitedFlags.length}</h3>
            <ol>
                {
                    visitedCountries.map(country => <li key={country.cca3}>
                    {country.name.common}</li>)
                }
            </ol>

            <div className='visited-flags'>
                {
                    visitedFlags.map((flag, index) => <img key={index} src={flag}></img>)
                }
            </div>

            <div className='countries'>
            {
                countries.map(country =><Counrty key={country.cca3.cca3}
                handleVisitedCountries={handleVisitedCountries} handleVisitedFlags={handleVisitedFlags} country={country}></Counrty>)
            }
            </div>
        </div>
    );
};

export default Countries;