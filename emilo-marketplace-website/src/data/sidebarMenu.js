import {
  LayoutDashboard,
  Users,
  Gift,
  ShoppingBag,
  CreditCard,
  Star,
  Settings,
  Palette,
  Tags,
  Truck,
  BadgePercent,
  Plug,
  Bell,
  CircleHelp,
  LogOut,
  AppWindow,
  Briefcase
} from 'lucide-react';

export const sidebarMenu = [
  {
    title: 'Overview',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' }
    ]
  },
  {
    title: 'Manage',
    items: [
      { name: 'Users', icon: Users, path: '/dashboard/users' },
      { name: 'Gift Products', icon: Gift, path: '/dashboard/products' },
      { name: 'Orders', icon: ShoppingBag, path: '/dashboard/orders' },
      { name: 'Transactions', icon: CreditCard, path: '/dashboard/transactions' },
      { name: 'Reviews', icon: Star, path: '/dashboard/reviews' }
    ]
  },
  {
    title: 'Build',
    isGroup: true,
    items: [
      { name: 'General', icon: AppWindow, path: '/dashboard/general' },
      { name: 'Design', icon: Palette, path: '/dashboard/design' },
      { name: 'Categories', icon: Tags, path: '/dashboard/categories' },
      { name: 'Delivery Settings', icon: Truck, path: '/dashboard/delivery' },
      { name: 'Payments', icon: CreditCard, path: '/dashboard/payments' },
      { name: 'Integrations', icon: Plug, path: '/dashboard/integrations' }
    ]
  },
  {
    title: 'Marketing',
    isGroup: true,
    items: [
      { name: 'Coupons', icon: BadgePercent, path: '/dashboard/coupons' },
      { name: 'Campaigns', icon: Briefcase, path: '/dashboard/campaigns' },
      { name: 'Notifications', icon: Bell, path: '/dashboard/notifications' }
    ]
  }
];

export const bottomMenu = [
  { name: 'Help Center', icon: CircleHelp, path: '/dashboard/help' },
  { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
  { name: 'Logout', icon: LogOut, path: '/login', action: 'logout' }
];
