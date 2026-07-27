'use client';

import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu, MoreVertical, PenLine, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getAdminPageTitle } from './admin-navigation';

export function AdminTopbar() {
  const pathname = usePathname();
  const title = getAdminPageTitle(pathname);

  return (
    <header className="flex min-h-16 items-center justify-between gap-4 border-b bg-sidebar px-4 py-3 md:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              className="md:hidden"
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <Menu aria-hidden="true" className="size-4" />
              <span className="sr-only">메뉴 열기</span>
            </Button>
          </SheetTrigger>
          <SheetContent className="w-72 p-0" side="left">
            <SheetHeader className="sr-only">
              <SheetTitle>어드민 메뉴</SheetTitle>
            </SheetHeader>
            <AdminSidebar className="w-full border-r-0" />
          </SheetContent>
        </Sheet>

        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold md:text-2xl">
            {title}
          </h1>
          <p className="mt-1 hidden text-sm text-muted-foreground sm:block">
            Welcome back
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 md:gap-3">
        <div className="relative hidden w-56 lg:block">
          <Search
            aria-hidden="true"
            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label="검색"
            className="bg-input pl-9"
            placeholder="검색..."
            type="search"
          />
        </div>

        <Button asChild className="hidden gap-2 sm:inline-flex">
          <Link href="/posts/new">
            <PenLine aria-hidden="true" className="size-4" />글 작성
          </Link>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon-sm" type="button" variant="ghost">
              <MoreVertical aria-hidden="true" className="size-4" />
              <span className="sr-only">더보기</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Admin</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/posts/new">글 작성</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>로그아웃</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
