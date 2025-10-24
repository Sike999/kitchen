export default function IngridientCard ({ ingridient, text, dose }) {
    if (ingridient && text && dose) {
        return (
            <div style={{
                width:"200px", 
                height:"188px",
                display: "flex",
                flexDirection:"column",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#FFFFFF",
                borderRadius: "14px",
                margin:"4px"
            }}>
                <img src={ingridient} style={{
                    width:"105px",
                    height:"105px",
                    border: "1px solid #faf9f9f0",
                    borderRadius: "50%",
                    objectFit: "cover"
                }}/>
                <span style={{color: "black", fontWeight:"bold", margin:"0", }}>{dose}</span>
                <p style={{color: "#858585", margin:"2px"}}>{text}</p>
            </div>
        )
    } else {
        return (
            <div>
            </div>
        )
    }
}