import { useAuthStore } from '@/stores/authStores';


export const useAuth = () => {
    const { user, isAuthenticated, setUser, logout } = useAuthStore();

    const login = async (email: string, password: string) => {
        // TODO: Replace with actual API call
        // For now, mock login
        if (email && password.length >= 6) {
            const mockUser = {
                id: '1',
                email,
                name: 'John Doe',
                age: 30,
                height: 175,
                weight: 75,
                gender: 'male' as const,
                activityLevel: 'moderate' as const,
                goal: 'maintain' as const,
            };

            setUser(mockUser);
            localStorage.setItem('auth_token', 'mock_token');
            return mockUser;
        } else {
            throw new Error('Invalid credentials');
        }

    }

    const signup = async (email: string, password: string, name: string) => {
        // TODO: Replace with actual API call
        if (email && password.length >= 6 && name.length >= 2) {
            const mockUser = {
                id: '1',
                email,
                name,
                age: 25,
                height: 170,
                weight: 70,
                gender: 'male' as const,
                activityLevel: 'moderate' as const,
                goal: 'maintain' as const,
            };

            setUser(mockUser);
            localStorage.setItem('auth_token', 'mock_token');
            return mockUser;
        } else {
            throw new Error('Failed to create account');
        }

    };

    return {
        user,
        isAuthenticated,
        login,
        signup,
        logout,
    };
}