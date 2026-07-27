import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <Card className="w-full max-w-sm rounded-lg">
        <CardHeader>
          <CardTitle>관리자 로그인</CardTitle>
          <CardDescription>인증 연결 전 placeholder</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" type="button">
            로그인 설정 예정
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
