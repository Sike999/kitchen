import CategoryCard from "./categoryCard";

export default function CategorySection({list,img}) {
    const meals = list.flatMap(category => 
        Object.values(category).flat()
    )
    return(
            <section style={{color:"#FFFFFF",}}>
                
                
        
                <img src={img} draggable="false" style={{borderRadius:"12px",display:"block",width:"99.2vw",height:"656px",objectFit:"cover",objectPosition:"center center", }}/>
        
                <div style={{height:"100px",}}></div>
                    <div style={{
                        marginLeft:"281px",
                        backgroundColor:"#F5F5F5",
                        width:"70vw",
                        minHeight:"500px",
                        display:"grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "20px",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "60px 120px",
                        borderRadius:"12px",
                        boxSizing: "border-box",
                        }}>
                    {meals.map((element,index) => (
                            <CategoryCard 
                            Name={element.Name}
                            image={element.image}
                            mealName={element.mealName}
                            cook={element.cook}
                            key={index}
                            />
                    ))}
                </div>
            </section>
    )
}