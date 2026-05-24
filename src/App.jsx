import './App.css';
import axios from "axios";
import Button from "./components/Button/Button.jsx";
import {useState} from "react";
import regionColor from "./helpers/regionColor.jsx";

function App() {
    // console.log("render app") // check render
    const [countries, setCountries] = useState([]); // Opdracht 1, stap 6 : State aanmaken om de informatie over alle landen in op te slaan. useState is [], omdat `data` een array is van objecten. Je verwacht dus een array.
    // console.log("countries", countries) // check render
    // const [amount,setAmount] = useState(0)

    async function fetchCountryData() {
        try {
            const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population,region,flags,cca3');

            result.data.sort((a,b) => a.population - b.population)
            console.log(result.data[0].name.common);
            setCountries(result.data); // Opdracht 1, stap 6 : Hier vervang je de oude state "countries" met nieuwe data
            // setAmount(result.data[0].population)

            console.log(result.data)
        } catch (e) {
            console.error(e);
        }
    }


    return (
        <>

            <Button
                type={'button'}
                onClick={fetchCountryData}
                text={'Informatie ophalen'}/>

            {countries.length > 0 ? (
                    <ul>
                        {countries.map(country => {
                            return (

                                <li key={country.cca3}>
                                    <div>
                                        <span><img src={country.flags.png} alt={country.flags.alt}/> </span>
                                        <span className={regionColor(country.region)}>
                                {country.name.common}
                            </span>
                                    </div>
                                    has a population of {country.population} people.

                                </li>
                            )
                        })
                        }
                    </ul>)
                : ("Hier moet de naam van het land komen")}


            {/*<li>*/}
            {/*    {countries.length > 0*/}
            {/*        ? <>*/}
            {/*            <div>*/}
            {/*                <span><img src={countries[0].flags.png} alt={countries[0].flags.alt}/> </span>*/}
            {/*                <span className={regionColor(countries[0].region)}>*/}
            {/*                    {countries[0].name.common}*/}
            {/*                </span>*/}
            {/*            </div>*/}
            {/*            has a population of {countries[0].population} people.*/}
            {/*        </>*/}
            {/*        : "Hier moet de naam van het land komen"}*/}
            {/*</li>*/}
        </>
    )
}


export default App
