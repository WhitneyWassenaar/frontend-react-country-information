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
    const [selectedCountry, setSelectedCountry] = useState({});
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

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

    // async function searchCountryInfo() {
    //     try {
    //         const result = await axios.get("https://restcountries.com/v3.1/alpha/NL");
    //         console.log(result.data);
    //         console.log(result.data[0].capital[0])
    //         setNetherlands(result.data[0])
    //
    //     } catch (e) {
    //         console.error(e);
    //     }
    // }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        try {
            // probeer de gegevens over dit land op te halen
            const response = await axios.get(`https://restcountries.com/v3.1/name/${searchQuery}`);
            // wanneer je de gegevens bekijkt, zul je zien dat data een array is met lengte 1. Om alleen het object op te slaan, gebruiken we [0]
            const country = response.data[0];
            console.log(country);
            // sla de informatie van dat land op in de state
            setSelectedCountry(country);
            // maak het invoerveld weer leeg
            setSearchQuery('');
        } catch (e) {
            console.error(e);
            // is er iets misgegaan? Vul dan de error-message box met de volgende elementen:
            setError(`${searchQuery} bestaat niet. Probeer het opnieuw.`);
        }
    }

    return (
        <>
            <main className="container">
                <div className="world-map">
                    <img src={worldmap} alt="Image of continents with their own color"/>
                    <h1>World regions</h1>
                </div>
                <form className="searchBar" onSubmit={handleSubmit}>
                    <input
                        type={"text"}
                        id={"query-field"}
                        name={"query"}
                        value={searchQuery}
                        maxLength={20}
                        size={10}
                        onChange={(event) => setSearchQuery(event.target.value)}
                    />
                    <Button
                        type={"submit"}
                        text={"Search!"}
                    />
                    {error && <span id="error-message">{error}</span>}
                </form>
                {selectedCountry?.flags?.png && (
                    <img className="flag"
                        src={selectedCountry.flags.png}
                        alt={selectedCountry.flags.alt || "Flag"}
                    />
                )}

                {selectedCountry?.name?.common && (
                    <>
                        <p>{selectedCountry.name.common} is situated in {selectedCountry.subregion} and the capital
                            is {selectedCountry.capital[0]}. It has a population
                            of {roundingFunction(selectedCountry.population)} million people and it borders
                            with {selectedCountry?.borders?.length} neighboring countries.</p>
                    </>
                )}

                {showButton && ( // conditioneel renderen
                    <Button
                        type={'button'}
                        onClick={fetchCountryData}
                        text={'Retrieve country information'}/>
                )}

                <div className="country-list-wrapper">
                    <CountryList
                        countries={countries}/>
                </div>

                {/*<Button*/}
                {/*    type={'button'}*/}
                {/*    onClick={searchCountryInfo}*/}
                {/*    text={'Zoek land'}*/}
                {/*/>*/}





            </main>
        </>
    )
}

export default App
