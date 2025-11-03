import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

// Function to fetch user data from database
const fetchUserData = async (userId) => {
	try {
		const response = await fetch(`/api/user/${userId}`);
		if (!response.ok) {
			throw new Error('Failed to fetch user data');
		}
		return await response.json();
	} catch (error) {
		console.error('Error fetching user data:', error);
		return null;
	}
};

// Auth store for JWT/mobile authentication flow and NextAuth integration
export const useAuthStore = create(
	devtools(
		persist(
			(set, get) => ({
				token: null,
				user: null,
				isLoading: false,
				error: null,
				
				// Basic setters
				setToken: (token) => set({ token }),
				setUser: (user) => set({ user, error: null }),
				setAuth: (token, user) => set({ token, user, error: null }),
				setLoading: (isLoading) => set({ isLoading }),
				setError: (error) => set({ error }),
				
				// Fetch and set complete user data from database
				fetchAndSetUser: async (userId) => {
					set({ isLoading: true, error: null });
					try {
						const userData = await fetchUserData(userId);
						if (userData) {
							set({ user: userData, isLoading: false, error: null });
							return userData;
						} else {
							set({ isLoading: false, error: 'Failed to fetch user data' });
							return null;
						}
					} catch (error) {
						set({ isLoading: false, error: error.message });
						return null;
					}
				},
				
				// Clear all auth data
				clearAuth: () => set({ 
					token: null, 
					user: null, 
					isLoading: false, 
					error: null 
				}),
				
				// Check if user is authenticated
				isAuthenticated: () => {
					const state = get();
					return !!state.user && (!!state.token || !!state.user.id);
				},
				
				// Get user role
				getUserRole: () => {
					const state = get();
					return state.user?.account?.role || state.user?.role || null;
				},
				
				// Check if user has specific role
				hasRole: (role) => {
					const userRole = get().getUserRole();
					return userRole === role;
				},
			}),
			{
				name: "auth-storage", // name of the item in storage
				partialize: (state) => ({ 
					token: state.token, 
					user: state.user 
				}),
			}
		)
	)
);

// Helper hook to check authentication status (works with both NextAuth and JWT)
export const useAuth = () => {
	const { 
		token, 
		user, 
		isLoading, 
		error,
		setToken, 
		setUser, 
		setAuth, 
		setLoading,
		setError,
		fetchAndSetUser,
		clearAuth,
		isAuthenticated,
		getUserRole,
		hasRole
	} = useAuthStore();

	return {
		token,
		user,
		isLoading,
		error,
		setToken,
		setUser,
		setAuth,
		setLoading,
		setError,
		fetchAndSetUser,
		clearAuth,
		isAuthenticated: isAuthenticated(),
		getUserRole,
		hasRole,
	};
};
