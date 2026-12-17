import { create } from 'zustand';

export const useUsersStore = create((set) => ({
  users: [],

  addUser: (user) =>
    set((state) => ({
      users: [
        ...state.users,
        {
          id: Date.now(),
          name: user.name.trim(),
          age: Number(user.age),
          email: user.email.trim(),
        },
      ],
    })),

  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
    })),
}));
