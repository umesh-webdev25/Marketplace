import { 
  Users, 
  ShoppingBag, 
  CreditCard, 
  Star, 
  Settings, 
  FileText, 
  Palette, 
  DollarSign, 
  Link as LinkIcon, 
  Terminal,
  HelpCircle,
  MessageSquare,
  Bell,
  Building,
  Mail,
  LogOut
} from 'lucide-react';

export const manageMenu = [
  { name: 'Users', icon: Users, path: '#' },
  { name: 'Listings', icon: ShoppingBag, path: '#' },
  { name: 'Transactions', icon: CreditCard, path: '#' },
  { name: 'Reviews', icon: Star, path: '#' },
];

export const buildMenu = [
  { 
    name: 'General', 
    icon: Settings, 
    path: '#',
    subItems: [
      { name: 'Marketplace name', path: '/dashboard/build/marketplace-name' },
      { name: 'Domain', path: '/dashboard/build/domain' },
      { name: 'Outgoing email address', path: '/dashboard/build/email' },
      { name: 'Localization', path: '/dashboard/build/localization' },
      { name: 'Access control', path: '/dashboard/build/access-control' },
    ]
  },
  { name: 'Content', icon: FileText, path: '#' },
  { name: 'Design', icon: Palette, path: '#' },
  { name: 'Users', icon: Users, path: '#' },
  { name: 'Listings', icon: ShoppingBag, path: '#' },
  { name: 'Transactions', icon: CreditCard, path: '#' },
  { name: 'Monetization', icon: DollarSign, path: '#' },
  { name: 'Integrations', icon: LinkIcon, path: '#' },
  { name: 'Advanced', icon: Terminal, path: '#' },
];

export const bottomMenu = [
  { name: 'Help Center', icon: HelpCircle, path: '#' },
  { name: 'Contact Support', icon: MessageSquare, path: '#' },
  { name: 'What\'s New', icon: Bell, path: '#' },
  { name: 'Organization Settings', icon: Building, path: '#' },
];
