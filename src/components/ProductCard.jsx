import Button from "./Button"

function ProductCard({data}) {
    return (
        <div className="product-card">
            <div className="product-card-header">
                <img className="Profile-image"
                    src={data.image}
                    alt={data.name}
                />      
            </div>
            <h1>{data.name}</h1>
            <div className="product-price">
            <u>{data.price}</u>
            </div>
            <p className="product-card-description">{data.description}</p>
            <Button productData={data} />
        </div>
    )
}

export default ProductCard;