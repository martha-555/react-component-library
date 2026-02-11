import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import SidebarMenu from '../../components/SidebarMenu';
import type { MenuItem } from '../../components/SidebarMenu/SidebarMenu';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

function SidebarWrapper({
  items,
  initialOpen = false,
}: {
  items: MenuItem[];
  initialOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  return (
    <div className="min-h-[400px] bg-gray-50 p-8">
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      >
        Open Menu
      </button>

      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
      />
    </div>
  );
}

const flatItems: MenuItem[] = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Profile', href: '#profile' },
  { label: 'Settings', href: '#settings' },
  { label: 'Help', href: '#help' },
];

const nestedItems: MenuItem[] = [
  { label: 'Dashboard', href: '#dashboard' },
  {
    label: 'Products',
    children: [
      { label: 'All Products', href: '#products' },
      { label: 'Add Product', href: '#add-product' },
      { label: 'Categories', href: '#categories' },
    ],
  },
  {
    label: 'Orders',
    children: [
      { label: 'All Orders', href: '#orders' },
      { label: 'Pending', href: '#pending' },
      { label: 'Shipped', href: '#shipped' },
    ],
  },
  { label: 'Settings', href: '#settings' },
];

const deepNestedItems: MenuItem[] = [
  { label: 'Home', href: '#home' },
  {
    label: 'Shop',
    children: [
      {
        label: 'Electronics',
        children: [
          { label: 'Phones', href: '#phones' },
          { label: 'Laptops', href: '#laptops' },
          { label: 'Accessories', href: '#accessories' },
        ],
      },
      {
        label: 'Clothing',
        children: [
          { label: 'Men', href: '#men' },
          { label: 'Women', href: '#women' },
          { label: 'Kids', href: '#kids' },
        ],
      },
      { label: 'Sale', href: '#sale' },
    ],
  },
  {
    label: 'Account',
    children: [
      { label: 'Profile', href: '#profile' },
      { label: 'Orders', href: '#orders' },
      {
        label: 'Settings',
        children: [
          { label: 'General', href: '#general' },
          { label: 'Security', href: '#security' },
          { label: 'Notifications', href: '#notifications' },
        ],
      },
    ],
  },
  { label: 'Contact', href: '#contact' },
];

export const Default: Story = {
  render: () => <SidebarWrapper items={flatItems} initialOpen />,
};

export const WithNestedItems: Story = {
  render: () => <SidebarWrapper items={nestedItems} initialOpen />,
};

export const WithDeepNesting: Story = {
  render: () => <SidebarWrapper items={deepNestedItems} initialOpen />,
};

export const ClosedState: Story = {
  render: () => <SidebarWrapper items={nestedItems} initialOpen={false} />,
};
