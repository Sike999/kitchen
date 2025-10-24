import gsap from "gsap"
import React, {useLayoutEffect} from "react"
export default function CategoryCard({image,Name,mealName,cook}) {

    useLayoutEffect(() => {
            gsap.fromTo('.ani', {opacity: 0, y: 20,}, {opacity: 1, y: 0,  duration: 0.6})
        },[])

        const handleClick = (e) => {
        e.preventDefault();
        gsap.to("body", {
            opacity: 0,
            duration: 0.25,
            onComplete: () => {
                window.location.href = `/category/App/${mealName}`;
            }
        });
    };

    return(
        <a href={`/category/App/${mealName}`} onClick={handleClick}>
        <div style={{position:"relative"}} className="ani">
            <img src={image} draggable={false} style={{width:"377px", height:"257px", borderRadius:"12px",objectFit:"cover",objectPosition:"center center"}}/>
            <span style={{borderRadius:"4px",backgroundColor:"#2c2c2c80",color:"#FFFFFF",position:"absolute",left:"10px",top:"220px"}}>{cook}</span>
            <h2 style={{color:"black", fontWeight:"bold",margin:"0",textAlign:"left"}}>{Name}</h2>
        </div>
        </a>
    )
}