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