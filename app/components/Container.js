"use client"

import Aside from "./Aside";
import Loader from "./Loader";
import Output from "./Output";
import Search from "./Search";
import Start from "./Start";
import { useSelector } from "react-redux";
import { useEffect } from "react";

export default function Container() {

    const { loading, hasSearched, Today, Forecast, } = useSelector((state) => state.WeatherSlice);

    useEffect(() => {
        if (Today) {
            BG(Today)
        }
    }, [Today])

    function BG(Today) {

        const time = new Date();
        const hour = time.getHours();

        if (!Today?.weather || Today.weather.length === 0) return;

        const main = Today.weather[0].main; // safe now

        const div = document.querySelector(".weather");

        if ((hour >= 21 || hour < 6) && (Today?.weather[0]?.main?.includes("Clouds") || Today?.weather[0]?.main?.includes("Clear"))) {
            div.style.backgroundImage = " url('/Images/BG/night.png') "
        }

        if (Today?.weather[0]?.main?.includes("Clouds") || Today?.weather[0]?.main?.includes("Clear")) {
            div.style.backgroundImage = " url('/Images/BG/clear.jpg') "
        }
        if (Today?.weather[0]?.main?.includes("rain")) {
            div.style.backgroundImage = " url('/Images/BG/rain.png') "

        }
        if (Today?.weather[0]?.main?.includes("Thunder") || Today?.weather[0]?.main?.includes("Lightning")) {
            div.style.backgroundImage = " url( ' /Images/BG/thunder.png') "
        }
        if (Today?.main?.temp<=18) {
            div.style.backgroundImage = "url(' /Images/BG/winter.jpg')"
        }

    }

    return (
        <div className="weather">
            <Aside></Aside>
            <Search></Search>
            {loading && <Loader></Loader>}
            {!hasSearched && !loading && <Start></Start>}
            {hasSearched && !loading && (
                Today?.cod === "404" || Today?.cod === '404'
                    ? <h2 className="not-found">City Not Found!</h2>
                    : (Today && Forecast && <Output />)
            )}
        </div>
    );
}