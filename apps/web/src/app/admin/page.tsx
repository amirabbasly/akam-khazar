import Link from 'next/link';
import Dashboard from '@/components/Dashboard';
import './admin-shortcut.css';

export default function Page() {
  return <><Dashboard admin/><Link className="admin-crm-shortcut" href="/admin/leads">CRM · پیگیری درخواست‌ها ↗</Link></>;
}
