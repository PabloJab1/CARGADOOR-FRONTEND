import { Card, CardContent } from "@/components/ui/card";

export function SignInLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-8 py-8 w-screen h-screen">
      <Card className="w-full h-full p-0">
        <CardContent className="px-0 h-full grid grid-cols-2">
          {children}
        </CardContent>
      </Card>
    </div>
  );
}
