# frontend-react-country-information documentatie

## Opdracht 1
1. Deze informatie wordt opgehaald van alle landen wanneer de gebruiker op de knop drukt:
   - Vlag van het land
   - Naam van het land
   - Aantal inwoners van het land
   
2. Wanneer er resultaten op de pagina worden getoond verdwijnt de knop

3. Er moet een endpoint gebruikt worden die informatie van alle landen ophaalt

4. Er wordt een afbeelding van de wereldkaart gebruikt. De afbeelding staat in de map `assets`.

5. Voor ieder land wordt het volgende weergegeven:
   - Naam van het land
   - Vlag van dat land
   - De zin: `Has a population of {amount} people`

6. Landen worden gesorteerd op populatie van laag naar hoog

7. Land-namen moeten weergegeven worden in een kleur die overeenkomt met het continent waar het land ligt. Daarvoor moet een helper-functie voor worden gemaakt die een regio-naam verwacht die gekoppeld is aan een kleur.
   - Africa: blauw
   - Americas: groen
   - Asia: rood
   - Europe: geel
   - Oceania: paars

### Stappenplan
1. Installeer en importeer Axios
   - Voer in, in de terminal: `npm install axios`
   - **Axios** is een package die het ophalen, versturen, updaten en verwijderen van data via HTTP-verzoeken (zoals GET, POST, PUT en DELETE) in de browser en Node.js vereenvoudigt.
   - **Uitleg over Node.js**: Node.js is een runtime environment die het mogelijk maakt om JavaScript-applicaties buiten de browser uit te voeren, zoals backend servers, API-servers en tools zoals Vite. Met Node.js kun je ook packages/libraries installeren, zoals React en Axios.
2. Achterhalen wat de endpoint is voor het ophalen van informatie over alle landen.
   1. Ik bezoek de pagina: https://restcountries.com/#endpoints
   2. Endpoint voor het ophalen van informatie over alle landen is:  `https://restcountries.com/v3.1/all?`
      - De `?` aan het einde van de endpoint betekent dat vanaf dat punt er query parameter ( of meerdere) moeten staan.
      - Op de endpoints pagina staat expliciet geschreven dat als je kiest voor de 'all' endpoint, dat je verplicht bent om een field(query parameter) mee te geven, anders krijg je een onjuiste response. 
      
      `Fields filter: You must specify the fields you need (up to 10 fields) when calling the all endpoint, otherwise you'll get a bad request response.`
   3. Om alle beschikbare fields te bekijken, klik je op [FIELDS.md](https://gitlab.com/restcountries/restcountries/-/blob/master/FIELDS.md)
   4. Field voor vlag: `flags`
      - Ik snapte even het verschil niet tussen de fields `flag` en `flags`. Maar na goed gelezen te hebben geeft `flag` een vlag-emoji terug en `flags` een vlag in bestandsformaten: svg en png.
   5. Field voor naam: `name`
      - Ik zag ook dat je kon kiezen uit offical, common en native name. Maar ik kijk later wel welke field echt nodig is.
   6. Field voor populatie: `population`
      - Geeft aantal inwoners in een land terug.
   Dus voor nu, als ik de naam, vlag en populatie van alle landen wil ophalen, gebruik ik deze endpoint: `https://restcountries.com/v3.1/all?fields=flags,name,population`
3. Knop aanmaken die een asynchrone functie aanroept wanneer je erop klikt.
   1. **Ik maak eerst de knop**
      - Ik heb een directory aangemaakt met de naam: `components` in `src` directory
      - In `components`  heb ik een directory aangemaakt met de naam `Button`
      - In de `Button` directory heb ik `Button.jsx` en `Button.css` toegevoegd
      - Styling van de knop heb ik in `Button.css` geschreven, en de knop zelf in `Button.jsx`.
      - Daarna injecteer ik de `Button` component in `App.jsx`
      - Code voor `Button.jsx` : 
   ``` javascript
   import "./Button.css";
   
   function Button({type,onClick,text}) {
   return (
   <button
   type={type}
   onClick={onClick}
   >
   {text}
   </button>
   )
   }
   
   export default Button;
   ```
   2. **Ik schrijf de asynchrone functie in `App.jsx`**
   
   ```javascript
   
   async function fetchCountryData() {
       try {
           const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population');
           console.log(result);
       } catch (e) {
           console.error(e);
       }
   }
   ```
      - `const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population');` is de HTTP request.
      - Nadat ik de asynchrone functie heb gekoppeld aan de knop ( via `onClick={fetchCountryData}`), inspecteer ik de pagina en bekijk wat er in de console staat.
      - Het valt mij op dat de data die ik heb opgehaald meer is dan ik had opgevraagd in de HTTP request.
        - Behalve de data die is teruggegeven, zie ik ook:
          - config
          - headers
          - request
          - status
          - statusText
          - [[Prototype]]:Object
          
        Dat is **Metadata**, dat is data die informatie bevat hoe die data is binnengekomen
      - Ik zal dus specifieker moeten zijn met wat ik precies wil opvragen van de API.
      - Als ik al deze data heb opgeslagen in `result`, dan zal ik dus in `result` , `data` moeten aanroepen. Om te testen of dit werkt kan ik in de console.log, dus specifiek aangeven dat ik in `result`, alleen `data` wil zien. Dus de console.log wordt: `console.log(result.data)`
      - Nu zie ik in de console een array van objecten genaamd `data`. En elk object bevat de keys: flags, name en population.
   
   
4. Loggen van de naam van het allereerste land in `data`
   - Op basis van hoe de data is opgebouwd kan je de naam van het allereerste land in `data` opvragen door het volgende pad in de console in te voeren: `console.log(result.data[0].name.common);`
   - Het resultaat is dan : `Anguilla`

5. Aanmaken van een stukje state om de informatie over alle landen in op te slaan.
   - De initiële waarde van useState countries is `[]` omdat je een array (data) terug verwacht.
   - Om het resultaat op de pagina te kunnen zien, is er gekozen om `{countries.length}` aan te roepen, omdat je geen array op een pagina kan weergeven, dus voor nu doe ik de lengte van de array. Dat is dus 250, dat zal dus 250 (objecten) landen zijn.


6. Dezelfde state gebruiken om de naam van het allereerste land weer te geven in een `<li>` -tag op de pagina
   - Ik probeerde eerst : 
   ```javascript
   <li>{countries[0].name.common}</li>
   ```
   **Met de gedachte dat:**
   - `setCountries` er voor zorgt dat `countries` al `result.data` teruggeeft, dus een array.
   - Dat daarom `countries[0]` het eerste land in de array aanspreekt, en van daaruit `.name.common` de naam van het land terugkrijgt.
   - DUS, dit klopt
   - MAAR, op de eerste render is `countries` nog een lege array namelijk de initiële waarde die ik bij de useState heb aangegeven. En dat is `[]`. Dus krijg ik een foutmelding `Uncaught TypeError: Cannot read properties of undefined (reading 'name')
     at App ` omdat de array nog leeg is.
   

   **Dus ik moet mij afvragen, bestaat het eerste element al wel?**

   - Dus als er data is, voer dan de code uit.
   - Dus dacht ik meteen aan het gebruik van ternary operator
   ```javascript
     <li>
     {countries 
     ? countries[0].name.common 
     : "bestaat niet"}
     </li>
   ```
   - En nog steeds klopt de code niet, want `countries` is een array, (een lege array). En een lege array in JavaScript is truthy. DUS:
     - `countries` is een lege array en is truthy, daarna wordt er een poging gedaan om `countries[0].name.common` uit te voeren, en dat mislukt. Want je kan geen objecten aanspreken in een lege array toch?

   **Dus hoe zorg ik er voor dat de naam van de allereerste land wel op de pagina komt te staan?**
   - Het moet dus een conditie zijn die er voor zorgt dat code `countries[0].name.common ` uitgevoerd wordt als de array voorzien is van data.
   - Het moet een VEILIGE check zijn dus:
     - `countries` niet veilig want het is in de eerste render nog een lege array.
     - `countries[0]` niet per se onveilig maar wel heel erg beperkt tot de eerste object in de array. Je zegt eigenlijk, als de eerste object in de array bestaat, geef dan de eerste object in de array weer. Dat is ook best herhalend, wat niet echt nodig is.
     ```javascript
     <li>
     {countries[0] 
     ? countries[0].name.common 
     : "bestaat niet"}
     </li>
     ```
     - `countries` checkt de lengte van de array, dit betekent dat alle objecten in de array geladen zijn, je checkt dus of er minstens 1 item in de array is, want als dat zo is, dan bestaat `countries[0]` sowieso en is `name.common` veilig.
      ```javascript
     <li>
     {countries.length
     ? countries[0].name.common
     : "Hier moet de naam van het land komen"}
     </li>
     ```
7. Ik kwam er achter dat ik het renderproces in React eigenlijk niet goed begreep. Want waarom ziet react wel 250 objecten in de array als ik `countries.length` gebruik maar niet gewoon `countries`?

   - Dat komt omdat bij de eerste render, `countries = []` een lege array is, dit geld voor de hele App.jsx component. `countries` is niet pas `[]` als de knop wordt gedrukt, dit is al vanaf het eerste moment van het renderproces.
   - Pas als de knop wordt ingedrukt start de 2de render, en dan wordt de async functie `fetchCountryData` aangeroepen en wordt data opgehaald, dan heeft de array wel data (250 objecten om precies te zijn).
   - Als ik deze code zou gebruiken:
   ```javascript
   <li>
     {countries
     ? countries[0].name.common
     : "bestaat niet"}
     </li>
   ```
   
Bestaat `countries ` als een lege array, en dat is `[]` dus truthy en dus zal het proberen om `countries[0].name.common` uit te voeren op een lege array, en dat kan niet.

   - Gebruik je deze code:
   - ```javascript
     <li>
     {countries.length
     ? countries[0].name.common
     : "Hier moet de naam van het land komen"}
     </li>
     ```
     Dan wordt er gekeken naar `countries.length` en de lengte van een lege array is 0, dus dat is falsy, ` : "Hier moet de naam van het land komen"` wordt dan eerst getoond . Als je dan op de knop drukt, wordt de data opgehaald en wordt `countries[0].name.common` getoond.

8. Zorg er voor dat ook de populatie wordt weergegeven.
   - Voor deze opdracht dacht ik dat het handiger zou zijn om een aparte state te maken voor `amount`, maar dat hoeft niet want je hebt al een state met `countries`, die gebruik je al in je `<li>` element. Je hoeft dan alleen maar de key `population` aan te spreken en dan heb je al de populatie van het allereerste land.
   
   - Ook dacht ik dat als ik een state zou aanmaken voor `amount` dat de initiële waarde `{}` zou zijn, maar dat klopt niet omdat de value van `population` een getal is, zou het logischer zijn om de initiële waarde op 0 te zetten.

   - Om nog specifieker te zijn, heb ik een expliciete check toegevoegd. 
     ```javascript
     <li>
     {countries.length > 0
     ? `${countries[0].name.common} has a population of ${countries[0].population}  people.`
     : "Hier moet de naam van het land komen"}
     </li>
     ```
     
9. Schrijf een helperfunctie die één regio-naam verwacht en op basis van deze regio de correcte kleur-naam als string teruggeeft.
   - Ik heb een helperfunctie geschreven:
   
```javascript
import "./regionColor.css";
function regionColor(regionName)

{
    if ( regionName === "Americas"){
    return "americas";
    } else if (regionName === "Africa") {
    return "africa";
    } else if (regionName === "Asia"){
    return "asia";
    } else if (regionName === "Europe") {
    return "europe";
    } else if (regionName === "Oceania"){
    return "oceania";
    } else {
    return ""
    }
}

export default regionColor;
```

- Wat ik even lastig vond was welke element ik moest gebruiken die de className zou gaan krijgen voor de naam van het land.
- Ik had in iedergeval de naam van het land gewrapt met een `<span>` element en die een className gegeven. Ik had toen wel de fout gemaakt om bijvoorbeeld alles na de `?` in backticks te zetten, daarna probeerde ik `${}` te gebruiken voor de landnaam en populatie maar werkte ook niet omdat in `jsx` gebruik je geen `$` meer, dan gebruik je gewoon `{}`.  Toen probeerde ik dus alle elementen aan elkaar te plakken met concatination, maar dat werkte ook niet, want alles na de `?` of `:` moet als 1 geheel teruggegven kunnen worden. Dus net zoals bij een functie met meerdere elementen kan je ook in dit geval gebruikmaken van fragments `<>`