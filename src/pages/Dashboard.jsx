import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:5157/api';

export default function Dashboard() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user || !user.id) {
            setLoading(false);
            return;
        }

        fetch(`${API_URL}/appointments/${user.id}`)
            .then((res) => {
                if (!res.ok) throw new Error('Не удалось загрузить заказы');
                return res.json();
            })
            .then((data) => {
                setAppointments(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [user]);

    if (!user) return <Navigate to="/login" replace />;

    return (
        <div className="container">
            <h2>Личный кабинет</h2>
            <p>Вы вошли как: <strong>{user.email}</strong></p>

            <h3 style={{ marginTop: '25px', marginBottom: '10px' }}>Ваши оформленные заказы и оплаты:</h3>

            {error && <p className="error-msg">{error}</p>}

            {loading ? (
                <p>Загрузка записей...</p>
            ) : appointments.length === 0 ? (
                <p>У вас пока нет оформленных услуг.</p>
            ) : (
                <div className="cart-list">
                    {appointments.map((app) => (
                        <div key={app.id} className="cart-item">
                            <span>{app.serviceName} ({app.quantity} шт.)</span>
                            <span>Оплачено: {app.total} руб.</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}