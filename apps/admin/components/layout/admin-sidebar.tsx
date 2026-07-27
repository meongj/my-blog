'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { adminNavigationItems } from './admin-navigation';

export function AdminSidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'flex h-full w-64 shrink-0 flex-col border-r bg-sidebar',
        className
      )}
    >
      <div className="px-6 py-6.5">
        <Link href="/" className="text-lg font-semibold tracking-normal">
          Blog Admin
        </Link>
      </div>

      <Separator />

      <nav className="flex-1 space-y-1 px-3 py-5">
        {adminNavigationItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Button
              key={item.href}
              asChild
              className={cn(
                'w-full justify-start gap-3',
                isActive && 'bg-secondary text-secondary-foreground'
              )}
              variant={isActive ? 'secondary' : 'ghost'}
            >
              <Link href={item.href}>
                <Icon aria-hidden="true" className="size-4" />
                {item.label}
              </Link>
            </Button>
          );
        })}
      </nav>

      <Separator />

      <div className="p-3">
        <Button
          className="w-full justify-start gap-3 text-muted-foreground"
          type="button"
          variant="ghost"
        >
          <LogOut aria-hidden="true" className="size-4" />
          로그아웃
        </Button>
      </div>
    </aside>
  );
}
