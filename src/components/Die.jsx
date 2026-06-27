export default function Die(props){

    const styles = {
        backgroundColor:props.isHeld ? "green" : "white"
    }
    return(
        <button 
        style={styles}
        onClick={()=>props.hold(props.id)} 
        aria-label={`Die with value ${props.value}, ${props.isHeld ? "held" : "notHeld"}`}
        aria-pressed={props.isHeld}
        >{props.value}</button>
    )
}
