import { useState } from 'react';
import data from './data.json';
import ProductList from './productList';
import Modal from './modal';
import Cart from './cart';


export default function ShoesStore() {
    const [products] = useState(data);
    const [productDetail, setProductDetail] = useState(null);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Hiển thị chi tiết sản phẩm
    const setStateModal = (product) => {
        setProductDetail(product);
    };

    // Đóng modal
    const closeModal = () => {
        setProductDetail(null);
    };

    // Thêm sản phẩm vào giỏ
    const handleAddToCart = (product) => {
        setCart((prev) => {
            const existing = prev.find((p) => p.id === product.id);
            if (existing) {
                return prev.map((p) =>
                    p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    // Tăng số lượng sản phẩm
    const handleIncrease = (id) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    // Giảm số lượng sản phẩm
    const handleDecrease = (id) => {
        setCart((prev) =>
            prev
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: Math.max(item.quantity - 1, 0) }
                        : item
                )
                .filter((item) => item.quantity > 0) // xóa nếu quantity = 0
        );
    };


    return (
        <div className="container mx-auto py-6 relative">
            <h1 className="text-3xl font-bold mb-4 text-center">Shoes Store</h1>

            <div className="flex justify-end mb-4">
                <button
                    onClick={() => setIsCartOpen(!isCartOpen)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                    🛒 Giỏ hàng ({cart.reduce((sum, p) => sum + p.quantity, 0)})
                </button>
            </div>

            <ProductList
                productsData={products}
                setStateModal={setStateModal}
                onAddToCart={handleAddToCart}
            />

            {productDetail && (
                <Modal content={productDetail} onClose={closeModal} />
            )}

            {isCartOpen && (
                <Cart
                    cart={cart}
                    setCart={setCart}
                    onClose={() => setIsCartOpen(false)}
                    onIncrease={handleIncrease}
                    onDecrease={handleDecrease}
                />
            )}
        </div>
    );
}
