function TempConvertor(props) {
    const temp = props.temp;
    const setTemp = props.tempFunction;
    const unit = props.unit;
    const setUnit = props.unitfunction;

    const tempConvertor = () =>{
        if(unit === 'C'){
            setTemp((temp * 9) / 5 + 32);
            setUnit('F');
        }else{
            setTemp((temp -32) * 5/9);
            setUnit('C');
        }
    }
    return(
        <button className="Convertor-button" onClick={tempConvertor}>Convertor</button>
    )
}
export default TempConvertor