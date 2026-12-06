import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <div className="card">
            <h3 className="card-title">{product.name}</h3>
            <p style={{ fontSize: '14px', opacity: 0.8, marginBottom: '10px' }}>
                {product.description}
            </p>
            <p className="card-price">{product.price} руб.</p>

            <div className="btn-group">
                <button className="btn" onClick={() => addToCart(product)}>
                    В корзину
                </button>
                <button
                    className="btn btn-secondary"
                    onClick={() => {
                        addToCart(product);
                        navigate('/cart');
                    }}
                >
                    Оформить сразу
                </button>
            </div>
        </div>
    );
}