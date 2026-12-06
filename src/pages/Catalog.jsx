import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const API_URL = 'http://localhost:5157/api';

export default function Catalog() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${API_URL}/services`)
            .then((res) => {
                if (!res.ok) throw new Error('Ошибка загрузки каталога услуг');
                return res.json();
            })
            .then((data) => {
                setServices(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="container"><h3>Загрузка услуг с сервера...</h3></div>;
    if (error) return <div className="container"><h3 className="error-msg">{error}</h3></div>;

    return (
        <div className="container">
            <h2>Каталог услуг</h2>
            <div className="catalog-grid">
                {services.map((service) => (
                    <ProductCard key={service.id} product={service} />
                ))}
            </div>
        </div>
    );
}