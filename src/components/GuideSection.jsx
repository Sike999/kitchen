import Steps from "./Steps"
export default function GuideSection({list}) {
    return(
        <section style={{ color:"#FFFFFF"}}>
            <div style={{
                width:"99vw",
            }}>
                <h1>Пошаговый рецепт</h1>
                {list.map((element, index) => (
                    <Steps 
                        rep={element.rep} 
                        num={element.num}
                        imgs={element.imgs}
                        doses={element.doses}
                        descs={element.descs}
                        key={index}/>
                   ))}
            </div>
        </section>
    )
}