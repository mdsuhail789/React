import React from "react";
import ReactDOM from "react-dom/client";
import '@fortawesome/fontawesome-free/css/all.min.css';


// footer
function Footer(){
    return(
        <div  className="footer">
    <img src="https://d3h2k7ug3o5pb3.cloudfront.net/image/2020-12-03/7c2b0e10-3559-11eb-918f-7f7b011be452.jpg"></img>
    </div>
    );
}


// header
function Button(){
    return(
    <div className="header">

        <div className="img">
            <img src="https://play-lh.googleusercontent.com/wpnNPYIrdHC3Q_bcFXGpwoMvFvvvQnZJHmFKzumq5ZTRZKIzfxURAUGOMqhPhVxnggY" width="80px" height="30px"></img>

        </div>

        <div className="but">
            <button>Men</button>
            <button>Woman</button>
            <button>Kids</button>
            <button>Home</button>

            
        </div>
          {/* search */}

        <div className="Search">
            <input type ="text" placeholder="Search for product , brands and grocery"></input>

        </div>

      {/* icon section */}

        <div className="icons" style={{display: "flex", alignItems: "center", gap: "15px", marginLeft: "20px"}}>
            <div style ={{display:"flex" ,flexDirection:"column", alignItems:"center"}}>
                <i className="fa-regular fa-heart" style={{fontSize: "22px"}} title="Wishlist"></i>
                <span fontSize="12px">Wishlist</span>
                
            </div>

            <div style ={{display:"flex" ,flexDirection:"column", alignItems:"center"}}>
                 <i className="fa-regular fa-user" style={{fontSize: "22px"}} title="Profile"></i>
                 <span fontSize="12px">Profile</span>
            </div>

            <div style ={{display:"flex" ,flexDirection:"column", alignItems:"center"}}>
                 <i className="fa-solid fa-shopping-bag" style={{fontSize: "22px"}} title="Bag"></i>
                 <span fontSize="12px">bag</span>
            </div>

            
     </div>

        
    </div>
    );
}

// Body

function Card(props){
    return(
        <div style={{textAlign:"center",padding:"2px" ,border:"2px solid black" , }}>
            <div>
               <img src="https://img.freepik.com/premium-psd/model-green-dress_1094163-26947.jpg" width="200" height="200"></img> 
            </div>
            <div style={{ backgroundColor:"green", color:"white" ,marginTop:"0px", padding:"6px 6px" ,borderBox:"box-sizing",border:"none"}}>
            <h2>{props.cloth}</h2>
            <h2>{props.off}</h2>
            <h2>Shop Now</h2>

            </div>
            
            
        </div>
    )
}

const arr =[{cloth:"Shirt",off:"10-20%"},{cloth:"kurta",off:"20-30%"},{cloth:"Pant",off:"5-20%"},{cloth:"T-Shirt",off:"40-50%"},{cloth:"Top-Town",off:"20-30%"},{cloth:"Dupatta",off:"30-40%"},{cloth:"Koti",off:"25-30%"},{cloth:"safa",off:"10-20%"}]
//footer

function App(){
    return(
        <>
            {/*Header and Body*/}


            <div >
                <Button/>

            </div>
            <div style={{display:"flex",justifyContent:"center", gap:"10px", flexWrap:"wrap"}}>
                {/* <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/> */}
                

        
                
                {
                    arr.map((value, index)=><Card key={index}  cloth ={value.cloth}off ={value.off}/>)
                }
            </div>


            {/* //footer */}

            <div>
                <Footer/>
            </div>

 

            
        </>
    )
}

const Root = ReactDOM.createRoot(document.getElementById("root"));
Root.render(<App/>);

