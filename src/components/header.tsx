"use client"
import React from 'react';
import { Button } from '@/components/ui/button';
import { useAppSelector, useAppDispatch } from '@/lib/hooks';
import { logout } from '@/lib/slices/authSlice';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const Header = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  const handleGetStarted = () => {
    router.push('/login');
  };

  return (
    <header className="w-full px-1 py-6 absolute top-0 left-0 right-0 z-20">
      <div className="px-10 mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
        <div className="flex items-center space-x-2">
          <img
            src="/images/logo.png"
            alt="FlixNet Logo"
            width={80}
          />
        </div>
        </Link>
        {/* User Info or Get Started Button */}
        {isAuthenticated && user ? (
          <div className="flex items-center space-x-4">
            <span className="text-white text-sm font-medium">
              Welcome, {user.name}
            </span>
            <Button
              onClick={handleLogout}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105"
            >
              Logout
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleGetStarted}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105"
          >
            Get Started
          </Button>
        )}
      </div>
    </header>
  );
};

export default Header;
