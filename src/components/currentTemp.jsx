import { useState } from "react";
import TempConvertor from "./tempConvertor";

function CurrentTemp(props) {
   const temp = props.temp;
   const settemp=props.Function;
   const [unit, setUnit] = useState('C');

   const increament = () => settemp(temp+1);
   const decreament = () => settemp(temp-1);
   const reset = () => settemp(0);

   return(
    <>
        <h1 className="Temp">{temp.toFixed(2)}&deg; {unit}</h1>
        <button className="Current-button" onClick={decreament}> - </button>
        <button className="Current-button" onClick={reset}> Reset </button>
        <button className="Current-button" onClick={increament}> + </button>
           <TempConvertor temp={temp} tempFunction={settemp} unit={unit} unitfunction = {setUnit}/>
    </>
   );
}
export default CurrentTemp;