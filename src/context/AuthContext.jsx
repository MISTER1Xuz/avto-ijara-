import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_PREFERENCES,
  STORAGE_KEYS,
  initializeAppStorage,
  readStorage,
  removeStorage,
  resetAllDemoData,
  writeStorage,
} from '../utils/storage.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    initializeAppStorage();
    return readStorage(STORAGE_KEYS.USERS, []);
  });

  const [currentUser, setCurrentUser] = useState(() => {
    initializeAppStorage();
    return readStorage(STORAGE_KEYS.CURRENT_USER, null);
  });

  const [preferences, setPreferences] = useState(() => {
    initializeAppStorage();
    return readStorage(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES);
  });

  const [notifications, setNotifications] = useState(() => {
    initializeAppStorage();
    return readStorage(STORAGE_KEYS.NOTIFICATIONS, []);
  });

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USERS, users);
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      writeStorage(STORAGE_KEYS.CURRENT_USER, currentUser);
    } else {
      removeStorage(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PREFERENCES, preferences);
  }, [preferences]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
  }, [notifications]);

  const login = useCallback(
    (email, password) => {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const found = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
      );
      if (!found) {
        return {
          success: false,
          error: "Email yoki parol noto'g'ri!",
        };
      }
      const safeSession = {
        id: found.id,
        name: found.name,
        email: found.email,
        phone: found.phone,
        role: found.role || 'user',
        createdAt: found.createdAt,
      };
      setCurrentUser(safeSession);
      return { success: true, user: safeSession };
    },
    [users]
  );

  const register = useCallback(
    ({ name, email, phone, password }) => {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
      if (exists) {
        return {
          success: false,
          error: 'Bu akkaunt allaqachon yaratilgan!',
        };
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name: String(name).trim(),
        email: normalizedEmail,
        phone: String(phone).trim(),
        password,
        role: 'user',
        createdAt: new Date().toISOString(),
      };

      setUsers((prev) => [...prev, newUser]);

      const safeSession = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: 'user',
        createdAt: newUser.createdAt,
      };
      setCurrentUser(safeSession);

      return { success: true, user: safeSession };
    },
    [users]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    removeStorage(STORAGE_KEYS.CURRENT_USER);
  }, []);

  const updateProfile = useCallback(
    ({ name, phone }) => {
      if (!currentUser) return false;
      const updatedSession = {
        ...currentUser,
        name: String(name).trim(),
        phone: String(phone).trim(),
      };
      setCurrentUser(updatedSession);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, name: updatedSession.name, phone: updatedSession.phone }
            : u
        )
      );
      return true;
    },
    [currentUser]
  );

  const updatePreferences = useCallback((patch) => {
    setPreferences((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleFavorite = useCallback((carId) => {
    setPreferences((prev) => {
      const currentFavs = Array.isArray(prev.favorites) ? prev.favorites : [];
      const exists = currentFavs.includes(carId);
      const nextFavs = exists
        ? currentFavs.filter((id) => id !== carId)
        : [...currentFavs, carId];
      return { ...prev, favorites: nextFavs };
    });
  }, []);

  const addNotification = useCallback(({ title, message, target = 'all' }) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      message,
      target,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 30));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const resetDemo = useCallback(() => {
    resetAllDemoData();
    setUsers(readStorage(STORAGE_KEYS.USERS, []));
    setPreferences(readStorage(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES));
    setNotifications(readStorage(STORAGE_KEYS.NOTIFICATIONS, []));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        isAuthenticated: Boolean(currentUser),
        isAdmin: currentUser?.role === 'admin',
        preferences,
        notifications,
        login,
        register,
        logout,
        updateProfile,
        updatePreferences,
        toggleFavorite,
        addNotification,
        markAllNotificationsRead,
        resetDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

export default AuthContext;
