import './App.css';
import axios from "axios";
import Button from "./components/Button/Button.jsx";
import {useState} from "react";
import CountryList from "./components/CountryList/CountryList.jsx";
import worldmap from "./assets/world_map.png";
import roundingFunction from "./helpers/roundingFunction/roundingFunction.jsx";


function App() {
    const [countries, setCountries] = useState([]);
    const [showButton, setShowButton] = useState(true);
    const [netherlands,setNetherlands] = useState({});

    async function fetchCountryData() {
        try {
            const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population,region,flags,cca3');
            result.data.sort((a, b) => a.population - b.population)

            setCountries(result.data);
            setShowButton(false); // Laat button verdwijnen nadat de data is opgehaald na het klikken

        } catch (e) {
            console.error(e);
        }
    }

    async function searchCountryInfo() {
        try {
            const result = await axios.get("https://restcountries.com/v3.1/alpha/NL");
            console.log(result.data);
            console.log(result.data[0].capital[0])
            setNetherlands(result.data[0])

        } catch (e) {
            console.error(e);
        }
    }

    return (
        <>

            <main className="container">
                <div className="map-button-wrapper">
                    <div className="world-map">
                        <h1>Country information</h1>
                        <img src={worldmap} alt="Image of continents with their own color"/>
                    </div>

                    {showButton && ( // conditioneel renderen
                        <Button
                            type={'button'}
                            onClick={fetchCountryData}
                            text={'Informatie ophalen'}/>
                    )}
                </div>
                <div className="country-list-wrapper">
                    <CountryList
                        countries={countries}/>
                </div>

                <Button
                type={'button'}
                onClick={searchCountryInfo}
                text={'Zoek land'}
                />
                {netherlands?.flags?.png && (
                    <img
                        src={netherlands.flags.png}
                        alt={netherlands.flags.alt || "Flag"}
                    />
                )}
                {netherlands?.name?.common && (
                    <>
                        <p>{netherlands.name.common} is situated in {netherlands.subregion} and the capital is {netherlands.capital[0]}. It has a population of {roundingFunction(netherlands.population)} million people and it borders with {netherlands?.borders?.length} neighboring countries.</p>
                    </>

                )}


            </main>
        </>
    )
}

export default App
