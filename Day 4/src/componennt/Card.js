function Card(props){
    return(
        <div style={{textAlign:"center",padding:"2px" ,border:"2px solid black" , }}>
            <div>
               <img src="https://img.freepik.com/premium-psd/model-green-dress_1094163-26947.jpg" width="200" height="200"></img> 
            </div>
            <div style={{ backgroundColor:"green", color:"white" ,marginTop:"0px", padding:"6px 6px" ,borderBox:"box-sizing",border:"none"}}>
            <h2>{props.cloth}</h2>
            <h2>{props.off}</h2>
            <h2>Price:{props.price}</h2>

            <h2>Shop Now</h2>

            </div>
            
            
        </div>
    )
}
export default Card;