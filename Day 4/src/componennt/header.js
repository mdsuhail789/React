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
export default Button;