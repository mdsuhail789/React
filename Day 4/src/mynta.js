import React,{useState} from "react";
import ReactDOM from "react-dom/client";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Card from "./componennt/Card";
import Button from "./componennt/header";
import Footer from "./componennt/footer";
import arr from "./utils/dummy";






// const arr =[{cloth:"Shirt",off:"10-20%"},{cloth:"kurta",off:"20-30%"},{cloth:"Pant",off:"5-20%"},{cloth:"T-Shirt",off:"40-50%"},{cloth:"Top-Town",off:"20-30%"},{cloth:"Dupatta",off:"30-40%"},{cloth:"Koti",off:"25-30%"},{cloth:"safa",off:"10-20%"}]
// //footer


function App(){
    let [A, setA]= useState(arr)

    
function sortArray(){
     A.sort((a,b)=>a.price-b.price);
     setA([...A]);

}

function  priceAbove499(){
    const B = arr.filter((value)=>value.price>499)
    setA(B);
}
    return(
        <>
            {/*Header and Body*/}

             <div >
                <Button/>

            </div>

            {/* sort price */}
            <button onClick ={sortArray} style={{background:"orange", color:"white"}}>Sort by Price</button>

            <button onClick ={priceAbove499} style={{background:"orange", color:"white"}}>Above 499</button>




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
                    A.map((value, index)=><Card key={index}  cloth ={value.cloth}off ={value.off} price={value.price}/>)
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
