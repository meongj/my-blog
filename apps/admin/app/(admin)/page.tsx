import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BarChart3, FileText, MessageCircle, Users } from 'lucide-react';

const stats = [
  { label: '오늘 방문자', value: '1,240', change: '+12.5%', icon: Users },
  { label: '이번 주 방문자', value: '8,430', change: '+7.2%', icon: BarChart3 },
  { label: '발행 글', value: '29', change: '전체', icon: FileText },
  { label: '최근 댓글', value: '3', change: '대기', icon: MessageCircle },
];

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="rounded-lg">
            <CardHeader className="flex items-center justify-between space-y-0">
              <CardDescription>{stat.label}</CardDescription>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex items-end justify-between">
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
              <Badge variant="secondary">{stat.change}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <Card className="rounded-lg xl:col-span-2">
          <CardHeader>
            <CardTitle>이번 주 방문자</CardTitle>
            <CardDescription>차트 데이터 연결 전 placeholder</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-40 items-end gap-2">
              {[55, 72, 48, 83, 91, 60, 44].map((height, index) => (
                <div
                  key={index}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <div
                    className="w-full rounded-sm bg-primary/70"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {['월', '화', '수', '목', '금', '토', '일'][index]}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-lg xl:col-span-3">
          <CardHeader>
            <CardTitle>인기 글</CardTitle>
            <CardDescription>글 조회수 API 연결 전 placeholder</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {[
              'React Query v5 정리',
              'Next.js App Router',
              'TypeScript 마이그레이션',
            ].map((title, index) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-md border px-3 py-2"
              >
                <Badge variant={index === 0 ? 'default' : 'secondary'}>
                  {index + 1}
                </Badge>
                <span className="truncate text-sm font-medium">{title}</span>
                <span className="ml-auto text-sm text-muted-foreground">
                  준비 중
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
