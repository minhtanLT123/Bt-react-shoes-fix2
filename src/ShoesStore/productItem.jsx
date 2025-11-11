
export default function ProductItem({ item, setStateModal, onAddToCart }) {
    const { name, image, price } = item;

    return (
        <div className="border rounded-xl shadow-sm p-4 text-center hover:shadow-md transition-all">
            <img src={image} alt={name} className="w-full h-48 object-cover rounded-md" />
            <h2 className="text-lg font-semibold mt-2">{name}</h2>
            <p className="text-gray-600 mb-3">{price.toLocaleString()} VND</p>
            <div className="flex justify-center gap-2">
                <button
                    onClick={() => setStateModal(item)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Xem chi tiết
                </button>
                <button
                    onClick={() => onAddToCart(item)}
                    className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                    Thêm
                </button>
            </div>
        </div>
    );
}
