import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function NewPostPage() {
  return (
    <Card className="rounded-lg">
      <CardHeader>
        <CardTitle>글 작성</CardTitle>
        <CardDescription>
          react-hook-form, Zod, Markdown editor 연결 전 placeholder
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid min-h-72 place-items-center rounded-md border border-dashed text-sm text-muted-foreground">
          작성 폼이 들어갈 영역
        </div>
      </CardContent>
    </Card>
  );
}
