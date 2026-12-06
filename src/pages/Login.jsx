import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        if (!email.trim() || !email.includes('@')) {
            return 'Введите корректный Email';
        }
        if (password.length < 4) {
            return 'Пароль должен содержать минимум 4 символа';
        }
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);
        const action = isRegistering ? register : login;
        const res = await action(email, password);
        setLoading(false);

        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="container login-container">
            <h2>{isRegistering ? 'Регистрация' : 'Авторизация'}</h2>
            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={handleSubmit} className="login-form" noValidate>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Пароль (от 4 символов)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" className="btn" disabled={loading}>
                    {loading ? 'Отправка...' : isRegistering ? 'Зарегистрироваться' : 'Войти'}
                </button>
            </form>

            <button
                type="button"
                className="toggle-auth-btn"
                onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
            >
                {isRegistering ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться'}
            </button>
        </div>
    );
}