import ProductItem from "./productItem";


export default function ProductList({ productsData, setStateModal, onAddToCart }) {
    return (
        <div className="grid grid-cols-3 gap-6">
            {productsData.map((product) => (
                <ProductItem
                    key={product.id}
                    item={product}
                    setStateModal={setStateModal}
                    onAddToCart={onAddToCart}
                />
            ))}
        </div>
    );
}
