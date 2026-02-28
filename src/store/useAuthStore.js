import { create } from 'zustand';

const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  registeredUsers: JSON.parse(localStorage.getItem('saasfin_registered_users') || '[]'),
  
  register: (name, email, password) => {
    const { registeredUsers } = get();
    if (registeredUsers.find(u => u.email === email)) {
      throw new Error('User already exists. Please log in.');
    }
    
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // Note: In a real app this must be hashed. Storing plaintext only for MVP demonstration
      subscriptionStatus: 'premium'
    };
    
    const updatedUsers = [...registeredUsers, newUser];
    localStorage.setItem('saasfin_registered_users', JSON.stringify(updatedUsers));
    
    set({
      registeredUsers: updatedUsers,
      user: newUser,
      isAuthenticated: true
    });
  },

  login: (email, password) => {
    const { registeredUsers } = get();
    const user = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid credentials or user not registered.');
    }
    
    set({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        subscriptionStatus: user.subscriptionStatus
      },
      isAuthenticated: true
    });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  }
}));

export default useAuthStore;
