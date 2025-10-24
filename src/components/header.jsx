export default function Header({head}) {
    return(
        <header style={{color:"#ffffff", display:"flex",position:"absolute", marginTop:"10px"}}>
            <div style={{
                backgroundColor:'#2c2c2c80',
                width:"400px",
                margin:"0 0 0 453px",
                borderRadius:"12px 0 0 12px",
                padding:"5px 0 5px 0",
            }}>
                <a href="http://localhost:5173/"><h2 style={{margin:"0"}}>Каталог</h2></a>
            </div>
            <div style={{
                backgroundColor:'#2c2c2c80',
                width:"596px",
                marginLeft:"4px",
                borderRadius:"0 12px 12px 0",
                padding:"5px 0 5px 0",
            }}>
                <h2 style={{margin:"0"}}>{head}</h2>
            </div>
        </header>
    )
}