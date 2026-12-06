import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();
const API_URL = 'http://localhost:5157/api';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('currentUser');
        return saved ? JSON.parse(saved) : null;
    });

    const login = async (email, password) => {
        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();

            if (!res.ok) return { success: false, message: data.message || 'Ошибка входа' };

            setUser(data);
            localStorage.setItem('currentUser', JSON.stringify(data));
            return { success: true };
        } catch {
            return { success: false, message: 'Сервер недоступен' };
        }
    };

    const register = async (email, password) => {
        try {
            const res = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();

            if (!res.ok) return { success: false, message: data.message || 'Ошибка регистрации' };

            setUser(data);
            localStorage.setItem('currentUser', JSON.stringify(data));
            return { success: true };
        } catch {
            return { success: false, message: 'Сервер недоступен' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);