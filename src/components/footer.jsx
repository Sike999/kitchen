export default function Footer() {
    return(
        <footer>
            <div style={{
                backgroundColor:"#F5F5F5",
                width:"99vw",
                height:"120px",
                display:"flex",
                justifyContent:'space-between',
                alignItems:"center",
                borderRadius:"12px",
                padding: "0 50px",
                boxSizing: "border-box",
                marginTop:"50px"
            }}>
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start"
                }}>
                    <span>© 2025–2025</span>
                    <span>Фамиля Имя Отчество</span>
                </div>
                <div style={{
                    display: "flex",
                    gap: "10px"
                }}>
                    <button className="icons">
                        <img src="/assets/icons/vk.png" style={{width:"46px",height:"46px"}}/>
                    </button>
                    <button className="icons">
                        <img src="/assets/icons/you.png" style={{width:"46px",height:"46px"}}/>
                    </button>
                </div>    
            </div>
        </footer>
    )
}