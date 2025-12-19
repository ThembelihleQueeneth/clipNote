import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { router, usePathname } from 'expo-router';
import { storage } from '@/app/utils/storage';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const user = await storage.getCurrentUser();
    
    // If user is logged in and tries to access auth pages, redirect to home
    if (user && (pathname === '/login' || pathname === '/register')) {
      router.replace('/(tabs)');
    }
    // If user is not logged in and tries to access protected pages, redirect to login
    else if (!user && !['/login', '/register'].includes(pathname)) {
      router.replace('/login');
    }
    
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <>{children}</>;
}