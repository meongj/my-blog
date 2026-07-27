import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Card className="rounded-lg">
      <CardHeader>
        <CardTitle>글 수정</CardTitle>
        <CardDescription>{id} 글 편집 화면 placeholder</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid min-h-72 place-items-center rounded-md border border-dashed text-sm text-muted-foreground">
          수정 폼이 들어갈 영역
        </div>
      </CardContent>
    </Card>
  );
}
