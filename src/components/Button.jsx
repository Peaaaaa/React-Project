export default function Button({ productData }) {
    function handleClick() {
        if (productData && productData.name) {
            alert(`${productData.name}`);
        } else {
            alert('Invalid item!');
        }
    }

    return (
        <button onClick={handleClick} className="cmp-button">
            Buy Now
        </button>
    );
}