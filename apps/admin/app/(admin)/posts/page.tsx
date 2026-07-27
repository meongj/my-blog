import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const placeholders = [
  { title: 'React Query v5 정리', section: 'React', status: '발행' },
  { title: 'Next.js App Router', section: 'React', status: '발행' },
  { title: 'Markdown editor draft', section: 'Admin', status: '임시저장' },
];

export default function PostsPage() {
  return (
    <Card className="rounded-lg">
      <CardHeader>
        <CardTitle>글 목록</CardTitle>
        <CardDescription>
          Markdown 파일 목록 API 연결 전 placeholder
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {placeholders.map((post) => (
          <div
            key={post.title}
            className="flex items-center gap-3 rounded-md border px-4 py-3"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{post.title}</p>
              <p className="text-xs text-muted-foreground">{post.section}</p>
            </div>
            <Badge variant={post.status === '발행' ? 'default' : 'secondary'}>
              {post.status}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
