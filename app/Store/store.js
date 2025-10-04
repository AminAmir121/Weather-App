import { configureStore } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const Fetch = createAsyncThunk(

    "weather/Fetch",
    async (Inp) => {

        const key = "9aa4d681b5e78dc022881b55a7331871";

        try {
            const Today = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${Inp}&appid=${key}&units=metric`);

            const TodayData = await Today.json();
            console.log("Today : ", TodayData);
            

            const Forecast = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${Inp}&units=metric&appid=${key}`);

            const ForecastData = await Forecast.json();
            console.log("Forecast : ", ForecastData);
            

            return {
                 Today: TodayData,
                  Forecast: ForecastData,
            };
           
        }
        catch (error) {
            console.log(error);
        }
    }

)

const WeatherSlice = createSlice({
    name : "weather",
    initialState :{
        Today : null,
        Forecast : null,
        loading : false,
        error : null,
        hasSearched : false,
        userInput : " ",
    },
    reducers : {
        setUserInput : (state, action)=>{
            state.userInput  = action.payload;
        }
    },

    extraReducers : (builder)=>{
        builder.addCase(Fetch.pending , (state)=>{
            state.loading = true;
            state.error = null;
            state.hasSearched = true;
            state.Today = null;
            state.Forecast = null;
        })
        .addCase(Fetch.fulfilled , (state, action)=>{
            state.loading = false;
            state.error  = null;
            state.hasSearched = true;
            state.Today  = action.payload.Today;
            state.Forecast  =  action.payload.Forecast;
        })
        .addCase(Fetch.rejected , (state)=>{
            state.loading = false;
            state.error = "Something went wrong";
            state.hasSearched = true;
            state.Today = null;
            state.Forecast = null;
        })
    }
})

const store = configureStore({
    reducer : {
        WeatherSlice : WeatherSlice.reducer
    }
})

export default store;
export const weatherActions = WeatherSlice.actions;
export  const {setUserInput} = WeatherSlice.actions