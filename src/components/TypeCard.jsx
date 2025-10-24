import gsap from "gsap"
import React, {useLayoutEffect} from "react"
export default function TypeCard({image,Name,categoryName}) {
    
    useLayoutEffect(() => {
            gsap.fromTo('.ani', {opacity: 0, y: 20,}, {opacity: 1, y: 0,  duration: 0.6})
        },[])

        const handleClick = (e) => {
        e.preventDefault();
        gsap.to("body", {
            opacity: 0,
            duration: 0.25,
            onComplete: () => {
                window.location.href = `/category/${categoryName}`;
            }
        });
    };

    return(
        <a href={`/category/${categoryName}`} onClick={handleClick}>
        <div className="ani" style={{padding:"20px"}}>
            <img src={image} draggable={false} style={{width:"377px", height:"257px", borderRadius:"12px",objectFit:"cover",objectPosition:"center center"}}/>
            <h2 style={{color:"black", fontWeight:"bold",margin:"0",textAlign:"left"}}>{Name}</h2>
        </div>
        </a>
    )
}