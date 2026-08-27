import Link from 'next/link';
import { AssistantAvatar } from '@/components/chat';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="flex w-full max-w-[520px] items-start gap-3">
        <AssistantAvatar />
        <div className="instrument-panel min-w-0 flex-1 rounded-[18px] p-6 sm:p-8">
          <div className="text-[11px] uppercase tracking-[0.26em] text-[rgba(190,211,243,0.62)]">404 / no match</div>
          <h1 className="mt-4 text-[36px] leading-[0.98] tracking-[-0.07em] text-white sm:text-[44px]">I don&apos;t have an answer for that one.</h1>
          <p className="mt-4 text-base leading-7 text-[rgba(230,239,255,0.72)]">This page doesn&apos;t exist — try the command palette (⌘K) or head back home.</p>
          <Link href="/" className="mt-6 inline-flex items-center rounded-full border border-[rgba(255,255,255,0.18)] px-5 py-3 text-sm !text-white transition hover:-translate-y-1 hover:border-[rgba(255,255,255,0.32)]">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
