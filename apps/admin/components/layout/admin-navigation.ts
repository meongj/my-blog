import {
  FilePenLine,
  FileText,
  LayoutDashboard,
  type LucideIcon,
} from 'lucide-react';

export type AdminNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const adminNavigationItems: AdminNavigationItem[] = [
  {
    label: '대시보드',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    label: '글 목록',
    href: '/posts',
    icon: FileText,
  },
  {
    label: '글 작성',
    href: '/posts/new',
    icon: FilePenLine,
  },
];

export function getAdminPageTitle(pathname: string) {
  const matchedItem = [...adminNavigationItems]
    .sort((a, b) => b.href.length - a.href.length)
    .find((item) =>
      item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
    );

  return matchedItem?.label ?? '어드민';
}
