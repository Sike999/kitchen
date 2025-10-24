
import IngridientCard from "./ingridientCard"
export default function IngridientSection({list}) {
    return(
        <section style={{color:"#FFFFFF"}}>
            <h1 style={{marginLeft:"-300px"}}>Ингридиенты</h1>
        <div style={{
            backgroundColor:"#F5F5F5",
            width:"99vw",
            height:"500px",
            display:"flex",
            flexWrap:"wrap",
            justifyContent:'center',
            alignContent:"space-around", 
            borderRadius:"12px",
            }}>
            {list.map((element, index) => (
                <IngridientCard 
                    key={index}
                    ingridient={element.ingridient} 
                    text={element.text} 
                    dose={element.dose}
                />
            ))}    
        </div>
        </section>
    )
}