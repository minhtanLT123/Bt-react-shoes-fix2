
export default function Modal({ content, onClose }) {
    const { name, image, price, description } = content;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div
            onClick={handleOverlayClick}
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        >
            <div className="bg-white p-6 rounded-xl w-96 shadow-lg relative">
                <button
                    onClick={onClose}
                    className="absolute top-2 right-3 text-gray-500 text-xl hover:text-red-500"
                >
                    ✖
                </button>

                <h2 className="text-xl font-bold mb-3">{name}</h2>
                <img src={image} alt={name} className="w-full h-56 object-cover rounded-md mb-3" />
                <p className="text-gray-700 mb-2">{description}</p>
                <p className="font-semibold text-blue-700">{price.toLocaleString()} VND</p>
            </div>
        </div>
    );
}
