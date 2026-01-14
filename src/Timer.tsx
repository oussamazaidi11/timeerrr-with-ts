import React,{useState,useRef,useEffect} from "react";

import './index.css'
function Timer() { 
    const [run,setstop]=useState(false)
    const[time,settimr]=useState(0)
    const intervs=useRef(0)
    const startref=useRef(0)
    const onstart=
    ()=>{ 
        setstop(true)
        intervs.current=Date.now()-time;

    }
     const onstop=
    ()=>{
        setstop(false)
        
    }
    const onreset=
    ()=>{
        setstop(false)
        settimr(0)
        
    }
    const displaytimer=()=>{ let hours = Math.floor(time / (1000 * 60 * 60));
        let minutes = Math.floor((time / (1000 * 60)) % 60);
        let seconds = Math.floor((time / 1000) % 60);
        let milliseconds = Math.floor((time % 1000) / 10);return   `${hours}:${minutes}:${seconds}:${milliseconds}`}
    useEffect(()=>{
    if(run){
    startref.current = setInterval(() => {
        settimr(Date.now()- intervs.current)
        
    }, 10);
}
 return ()=>{
    clearInterval(startref.current)
 }




    },[run])
return(
 <div className="timer">
    <div className="time">{displaytimer()}</div>
    <div className="control">
        <button onClick={onstart} className="startbtn">Start</button>
        <button onClick={onstop} className="Stopbtn">Stop</button>
        <button onClick={onreset} className="Resetbtn">Reset</button>

    </div>



 </div>







)
} 
export default Timer ;