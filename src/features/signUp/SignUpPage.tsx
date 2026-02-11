import { useState } from 'react';
import SidebarMenu from '../../components/SidebarMenu';
import type { MenuItem } from '../../components/SidebarMenu/SidebarMenu';
import SignUpForm from './SignUpForm';

const menuItems: MenuItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Account',
    children: [
      { label: 'Sign Up', href: '/sign-up' },
      { label: 'Sign In', href: '/sign-in' },
      { label: 'Forgot Password', href: '/forgot-password' },
    ],
  },
  {
    label: 'Legal',
    children: [
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
  {
    label: 'Help',
    href: '/help',
  },
];

export default function SignUpPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3">
        <span className="text-lg font-semibold text-gray-900">Test App</span>
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-100"
        >
          Menu
        </button>
      </header>

      <main className="flex flex-1 items-center justify-center p-6">
        <SignUpForm />
      </main>

      <SidebarMenu
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        items={menuItems}
      />
    </div>
  );
}
