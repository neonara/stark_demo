import type { Metadata } from 'next';
import LoginPage from '@/screens/login/LoginPage';

export const metadata: Metadata = { title: 'Connexion' };
export default function Page() { return <LoginPage />; }
