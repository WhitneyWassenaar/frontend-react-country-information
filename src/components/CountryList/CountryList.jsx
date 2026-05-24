import regionColor from "../../helpers/regionColor.jsx";
import "./CountryList.css";

function CountryList({countries}) {
    return (
        <>
            {countries.length > 0 ? (
                    <ul className="grid">
                        {countries.map(country => {
                            return (

                                <li key={country.cca3}>
                                    <div className="country-card">
                                        <div className="flag-name-wrapper">
                                        <span className="country-flag"><img src={country.flags.png} alt={country.flags.alt}/></span>
                                        <span className={`${regionColor(country.region)} country-name`}>
                                {country.name.common}
                            </span></div>

                                    Has a population of {country.population} people. </div>

                                </li>
                            )
                        })
                        }
                    </ul>)
                : ("Hier moet de naam van het land komen")}
        </>
    )
}

export default CountryList;