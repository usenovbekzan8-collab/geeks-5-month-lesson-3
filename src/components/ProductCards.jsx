

export const ProductCards = ({children}) => {
    
  return (
    <div 
        style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap"
        }}    
    >
        {children}
    </div>
  )
}
