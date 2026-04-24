'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Search, 
  Building2, 
  ClipboardList, 
  FileText, 
  Wallet, 
  FolderOpen, 
  Settings,
  Bell
} from 'lucide-react';
import styles from './Sidebar.module.css';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Oportunidades', href: '/oportunidades', icon: Search },
  { name: 'Minhas Empresas', href: '/empresas', icon: Building2 },
  { name: 'CRM de Licitações', href: '/crm', icon: ClipboardList },
  { name: 'Propostas', href: '/propostas', icon: FileText },
  { name: 'Financeiro', href: '/financeiro', icon: Wallet },
  { name: 'Documentos', href: '/documentos', icon: FolderOpen },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>LR</div>
        <span className={styles.logoText}>Licita Radar</span>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
              {isActive && <div className={styles.indicator} />}
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <Link href="/configuracoes" className={styles.navItem}>
          <Settings size={20} />
          <span>Configurações</span>
        </Link>
        <div className={styles.userProfile}>
          <div className={styles.avatar}>A</div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Admin User</span>
            <span className={styles.userRole}>Administrador</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
