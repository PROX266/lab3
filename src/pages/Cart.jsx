import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5157/api';

export default function Cart() {
    const { cart, removeFromCart, clearCart, totalPrice } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch(`${API_URL}/checkout`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id,
                    items: cart.map((item) => ({
                        serviceId: item.id,
                        quantity: item.count,
                        price: item.price,
                    })),
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Ошибка оформления заказа');

            clearCart();
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="container">
                <h2>Корзина пуста</h2>
                <Link to="/" className="btn" style={{ display: 'inline-block', marginTop: '15px', textDecoration: 'none' }}>
                    Перейти в каталог услуг
                </Link>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>Ваша корзина</h2>
            {error && <div className="error-msg">{error}</div>}

            <div className="cart-list">
                {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <span>{item.name}</span>
                        <span>{item.count} шт. × {item.price} руб. = {item.count * item.price} руб.</span>
                        <button className="btn btn-delete" onClick={() => removeFromCart(item.id)}>
                            Удалить
                        </button>
                    </div>
                ))}
            </div>

            <div className="cart-total">
                <h3>Итого: {totalPrice} руб.</h3>
                <button
                    className="btn btn-secondary"
                    style={{ marginTop: '15px' }}
                    onClick={handleCheckout}
                    disabled={loading}
                >
                    {loading ? 'Оформление...' : user ? 'Оплатить' : 'Войти для оплаты'}
                </button>
            </div>
        </div>
    );
}