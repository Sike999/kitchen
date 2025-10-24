import IngridientCard from "./ingridientCard"
export default function Steps({num,rep,imgs,doses,descs}){
    return(
        <div style={{
                width:"50vw",
                color:"#FFFFFF",
                margin:"0 auto"
            }}>
                <fieldset style={{borderColor:'#858585', borderRadius:"10px", margin:"15px 0 15px 0", width:"960px"}}>
                <legend style={{ textAlign: "left", margin:'0 0 80px 60px'}}>Шаг {num}</legend>
                <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center"}}>
                {imgs.map((element,index) => (
                   <IngridientCard 
                    ingridient={element} 
                    dose={doses[index]}
                    text={descs[index]}
                    key={index}
                    />
                ))}
                </div>
                <p>{rep}</p>
                </fieldset>
        </div>
    )
}