import React, { useState } from "react";
import CurrentTemp from "./components/currentTemp";
import '@fontsource/roboto/300.css';

function APP(){
const [temp, setTemp] = useState(0);

return(
  <div className="app-container">
    <h1 className="ThermoStat">THERMOSTAT</h1>
    <CurrentTemp temp={temp} Function={setTemp}/>
  </div>
);
}

export default APP;