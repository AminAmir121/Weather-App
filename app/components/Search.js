'use client'

import {  useRef } from "react";
import { useDispatch } from "react-redux";
import { Fetch , setUserInput } from "../Store/store";

export default function Search() {

    const Inp = useRef();
    const dispatch = useDispatch();

    const Click = (event) => {

        if (event.key === "Enter") {
    
            const search = Inp.current.value;
            console.log(search);
            dispatch(Fetch(search));
            dispatch(setUserInput(search));
            
        }

    }

    return (
        <input type="search" id="Inp" ref={Inp} autoComplete="off" placeholder="Enter City Name " onKeyDown={Click} />
    );
}