import type { ReactNode } from "react";
import Image from "next/image";

/** Photo beside the form on desktop; a short photo banner above it on small screens. */
export default function AuthSplitLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-surface grid grid-cols-1 lg:grid-cols-2">
      <section className="relative isolate flex min-h-52 items-end overflow-hidden bg-mabel-950 sm:min-h-64 lg:min-h-full">
        <Image
          src="/images/hlf-womens.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="-z-20 object-cover object-[center_35%] lg:object-[35%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-mabel-950/95 via-mabel-950/45 to-transparent" />
        <div className="w-full p-5 sm:p-8 lg:p-12 xl:p-16">
          <p className="max-w-lg text-2xl font-extrabold leading-tight tracking-tight text-balance text-white sm:text-3xl lg:text-5xl lg:leading-[1.1]">
            Your neighbourhood&apos;s boutiques, one account.
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85 lg:mt-4 lg:text-base">
            Clothes, shoes and bags from local stores, delivered to your door.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="w-full max-w-md">{children}</div>
      </section>
    </main>
  );
}
