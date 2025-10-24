import TypeCard from "./TypeCard";

export default function TypesSection({list}) {
    return(
            <section style={{color:"#FFFFFF",}}>
                <div style={{height:"100px",}}></div>
                    <h1 style={{marginLeft:"600px"}}>Все категории</h1>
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
                    {list.map((element,index) => (
                        <TypeCard 
                            Name={element.Name}
                            image={element.image}
                            categoryName={element.categoryName}
                            key={index}
                        />
                    ))}
                </div>
            </section>
    )
}