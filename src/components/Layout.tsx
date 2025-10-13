import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface LayoutProps {
    children: ReactNode;
    className?: string;
}

/**
 * Main layout component that provides consistent structure across the application
 */
export function Layout({ children, className }: LayoutProps) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <main className={cn('mx-auto max-w-4xl p-6', className)}>{children}</main>
        </div>
    );
}

export default Layout;
