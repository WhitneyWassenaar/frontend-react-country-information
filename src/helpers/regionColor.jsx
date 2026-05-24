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
    } else if (regionName === "Oceania") {
        return "oceania";
    } else if (regionName ==="Antarctic") {
        return "antarctic";
    } else {
        return ""
    }
}

export default regionColor;
