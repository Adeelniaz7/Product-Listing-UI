function ProductCard({item}){
    return(
        <div className="card">
            <img src={item.img} width="200"/>
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Add to Cart</button>
        </div>
    )
}
export default ProductCard;