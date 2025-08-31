import SearchBox from "./SearchBox"
import InfoBox from "./infoBox"
import { useState } from "react";

export default function WeatherApp(){
    const [weatherInfo, setweatherInfo] = useState({
        city: "Delhi",
        feelsLike: 25.08,
        temperature: 28.43,
        tempMin: 23.67,
        tempMax: 34.45,
        humidity: 54.68,
        weather: "Haze",
    });

    let updateInfo = (newInfo) =>{
        setweatherInfo(newInfo);
    }
    return(
        <div style={{textAlign : "center"}}>
           <h1 style={{ textAlign: "center", marginTop: "1rem" }}>
                Weather App by Arun made with <span style={{ color: "red" }}>♥</span>
            </h1>
            <SearchBox updateInfo = {updateInfo}></SearchBox>
            <InfoBox info = {weatherInfo}></InfoBox>
        </div>
    );
}