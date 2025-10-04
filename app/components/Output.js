import { useSelector } from "react-redux";


export default function Output() {

    const { loading, hasSearched, Today, Forecast, userInput } = useSelector((state) => state.WeatherSlice);


    const input = userInput.charAt(0).toUpperCase() + userInput.slice(1);

    const date = new Date();

    const hour = date.getHours();

    const dat = date.getDate();
    const mon = date.getMonth() + 1;
    const year = date.getFullYear();

    const fullDate = `${dat}-${mon}-${year}`

    const todayTemp = Math.round(Today?.main?.temp);

    const  p = "%"
    const k = "Km/h"


    function Icon(Today) {
        if ((hour >= 20 || hour < 5) && (Today?.weather[0]?.description?.includes("clear sky "))) {
            return <img src="/Images/Icons/moon.png"  ></img>
        }
        if ((hour >= 20 || hour < 5) && (Today?.weather[0]?.description?.includes("partly cloudy"))) {
            return <img src="/Images/Icons/pcn.png"  ></img>
        }
        if (Today?.weather[0]?.description?.includes("clear sky")) {
            return <img src="/Images/Icons/sunny.png" ></img>
        }
        if (Today?.weather[0]?.main?.includes("Clouds")) {
            return <img src="/Images/Icons/pc1.png" ></img>
        }
        if (Today?.weather[0]?.description?.includes("rain")) {
            return <img src="/Images/Icons/rain1.png" ></img>
        }
        if (Today?.weather[0]?.description?.includes("thunder")) {
            return <img src="/Images/Icons/thunder.webp" ></img>
        }
        if (Today?.weather[0]?.description?.includes("lightning")) {
            return <img src="/Images/Icons/lightning.png" ></img>
        }
    }

    function ForIcon(path) {

        if (path.description.includes("clear sky")) {
            return <img src="/Images/Icons/sunny.png" ></img>
        }
        if (path.main.includes("Clouds")) {
            return <img src="/Images/Icons/pc1.png"  ></img>
        }
        if (path.description.includes("rain")) {
            return <img src="/Images/Icons/rain1.png" ></img>
        }
        if (path.description.includes("thunder")) {
            return <img src="/Images/Icons/thunder.webp" ></img>
        }
        if (path.description.includes("lightning")) {
            return <img src="/Images/Icons/lightning.png" ></img>
        }

    }



    return (
        <div className="output">

            <div className="up">

                <div className="location">
                    <img src="/Images/Icons/home.png" alt="" />
                    <h3>{input}</h3><h3>{fullDate}</h3>
                </div>

                <div className="forecast">
                    <h1 className="temp" >{todayTemp}</h1>

                    <div className="for-detail">
                        { <h1 className="des"  >{Today?.weather[0]?.description
                            ?.split(" ")
                            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(" ")}</h1> } 
                    </div>

                    <div className="weather-icon">
                        {Icon(Today)} 
                        
                    </div>

                </div>

                <div className="wind">
                    <img src="/Images/Icons/wind.png" alt="" />
                    <h1>{Today?.wind?.speed} <span  className="k"  >{k}</span> </h1>
                </div>

                <div className="humidity">
                    <img src="/Images/Icons/humidity.png" alt="" />
                    <h1>{Today?.main?.humidity}<span>{p}</span></h1>
                </div>



            </div>

            <div className="low">
                <h2 className="fut" >Upcoming Weather</h2>

                <div className="days">

                    <div className="day">
                        <h1 className="day-temp" >{Math.round(Forecast?.list[10]?.main?.temp)}</h1>
                        <h5>{
                            new Date(Forecast?.list[10]?.dt_txt).toLocaleDateString("en-US", {
                                weekday: "long",
                                day: "numeric",
                                month: "short"
                            }).replace(",", "")
                        }</h5>
                        {<h4>{Forecast?.list[10]?.weather[0]?.description.split(" ")
                            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(" ")}</h4> } 
                         {ForIcon(Forecast?.list[10]?.weather[0])} 
                        

                    </div>

                    <div className="day">
                        <h1 className="day-temp" >{Math.round(Forecast?.list[17]?.main?.temp)}</h1>
                        <h5>{
                            new Date(Forecast?.list[17]?.dt_txt).toLocaleDateString("en-US", {
                                weekday: "long",
                                day: "numeric",
                                month: "short"
                            }).replace(",", "")
                        }</h5>
                        { <h4>{Forecast?.list[17]?.weather[0]?.description.split(" ")
                            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(" ")}</h4> } 
                         {ForIcon(Forecast?.list[17]?.weather[0])} 
                        
                    </div>


                    <div className="day">
                        <h1 className="day-temp" >{Math.round(Forecast?.list[26]?.main?.temp)}</h1>
                        <h5>{
                            new Date(Forecast?.list[26]?.dt_txt).toLocaleDateString("en-US", {
                                weekday: "long",
                                day: "numeric",
                                month: "short"
                            }).replace(",", "")
                        }</h5>
                        { <h4>{Forecast?.list[26]?.weather[0]?.description.split(" ")
                            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(" ")}</h4> } 
                         {ForIcon(Forecast?.list[26]?.weather[0])}  
                    </div>

                </div>
                
            </div>

        </div>
    );
}