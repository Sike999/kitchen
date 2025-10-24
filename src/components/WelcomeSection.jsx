export default function WelcomeSection({meal,caption,description,prep,cook,cal}) {
    return (
        <section style={{
            width: "99vw",
            display: "flex",
            overflowX: "hidden",
            margin:"0",
            padding:"0"
        }}>
            <div style={{width: "50%", backgroundColor: " #242424", display:"flex", flexDirection:"column", justifyContent:"center",color:"#FFFFFF",}}>
                
                <h1>{caption}</h1>
                <p>{description}</p>

                <div style={{display:"flex",color:'#858585', justifyContent:"center"}}>

                    <div className="infoMeal">
                        <span>Подготовка</span>
                        <p className="calMin">{prep}</p>
                    </div>

                    <div className="infoMeal">
                        <span>Готовка</span>
                        <p className="calMin">{cook}</p>
                    </div>

                    <div className="infoMeal">
                        <span>Калории</span>
                        <p className="calMin">{cal}</p>
                    </div>
                </div>
            </div>
            <div style={{width: "50%",}}><img src={meal} draggable="false" style={{width:"960px",height:"956px",objectFit:"cover",objectPosition:"center center", margin:"0"}}/></div>
        </section>
    )
}