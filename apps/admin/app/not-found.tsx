export default function NotFound() {
  return (
    <main className="shell">
      <div className="grid max-w-sm gap-2 text-center">
        <h1 className="text-xl font-semibold">페이지를 찾을 수 없어요</h1>
        <p className="text-sm text-muted-foreground">
          요청한 어드민 페이지가 존재하지 않습니다.
        </p>
      </div>
    </main>
  );
}
