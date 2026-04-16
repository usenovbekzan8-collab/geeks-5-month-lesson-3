// import cls from "./ProductCard.module.css"


export const ProductCard = ({ card }) => {
    const { id, title, price, image } = card

    const handleBuy = () => {
        console.log("ID товара:", id)
        console.log("Название:", title)
    }
    
    

    return (
        <div className="card">
            <img src={image} alt={title} className="cardImage" />

            <h2>{title}</h2>
            <p>{price}</p>

            <button onClick={handleBuy}>
                Buy now
            </button>
        </div>
    )
}