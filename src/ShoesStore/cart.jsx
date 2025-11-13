
export default function Cart({ cart, setCart, onClose, onIncrease, onDecrease }) {
    const handleRemove = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="fixed top-0 right-0 w-96 h-full bg-white shadow-2xl p-6 overflow-y-auto z-50">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">🛍️ Giỏ hàng</h2>
                <button onClick={onClose} className="text-gray-500 hover:text-red-500 text-xl">✖</button>
            </div>

            {cart.length === 0 ? (
                <p className="text-gray-500 text-center">Giỏ hàng trống.</p>
            ) : (
                cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center mb-4 border-b pb-2">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                        <div className="flex-1 ml-3">
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-gray-600 text-sm">{item.price.toLocaleString()} VND</p>
                            <div className="flex gap-2 ">
                                <p className="text-sm text-gray-700">SL: {item.quantity}</p>
                                <button onClick={() => onIncrease(item.id)}>➕</button>
                                <button onClick={() => onDecrease(item.id)}>➖</button>
                            </div>
                        </div>
                        <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700">🗑️</button>
                    </div>
                ))
            )}

            {cart.length > 0 && (
                <div className="mt-4 text-right font-bold">
                    Tổng: {cart.reduce((sum, i) => sum + i.price * i.quantity, 0).toLocaleString()} VND
                </div>
            )}
        </div>
    );
}
