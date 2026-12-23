import { CalendarCheck, ShieldCheck, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const features = [
  {
    icon: CalendarCheck,
    title: 'Đặt lịch dễ dàng',
    description: 'Tìm kiếm dịch vụ và lựa chọn khung giờ phù hợp.',
  },
  {
    icon: ShieldCheck,
    title: 'An toàn và đáng tin cậy',
    description: 'Hướng tới trải nghiệm đặt lịch và thanh toán an toàn.',
  },
  {
    icon: Sparkles,
    title: 'Hỗ trợ bởi AI',
    description: 'Tự động hóa quy trình xác nhận lịch hẹn.',
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2 text-primary">
            <CalendarCheck className="size-7" />
            <span className="text-2xl font-bold">bookly.</span>
          </div>

          <Badge variant="secondary">Development</Badge>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <Badge variant="outline" className="mb-6">
          AI-Powered Service Booking Platform
        </Badge>

        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Dịch vụ bạn cần.
          <br />
          <span className="text-primary">Lịch hẹn bạn chọn.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Khám phá dịch vụ, lựa chọn chuyên viên và đặt lịch chỉ trong vài bước đơn giản.
        </p>

        <div className="mt-8">
          <Button size="lg" disabled>
            Sắp ra mắt
          </Button>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardContent className="flex flex-col items-center gap-4 p-8">
                <div className="rounded-xl bg-secondary p-4 text-primary">
                  <Icon className="size-7" />
                </div>

                <h2 className="text-lg font-semibold">{title}</h2>

                <p className="text-sm text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Bookly — Under Development
      </footer>
    </main>
  );
}
