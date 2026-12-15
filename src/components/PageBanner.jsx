import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageBanner({
  eyebrow,
  heading,
  description,
  image,
  imageAlt,
  breadcrumbLabel,
}) {
  return (
    <section className="relative overflow-hidden bg-[#0C1B2E] text-white">
      <div className="pointer-events-none absolute inset-0">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            aria-hidden="true"
            className="object-cover opacity-20"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-[#071220]/95 via-[#0C1B2E]/90 to-[#142D4C]/85" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF5800]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300"
            >
              <Link href="/" className="transition-colors hover:text-[#FF7A33]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-[#FF7A33]">{breadcrumbLabel}</span>
            </nav>

            {eyebrow && (
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5800]/35 bg-[#FF5800]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#FF7A33]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5800]" />
                  {eyebrow}
                </span>
              </div>
            )}

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {heading}
            </h1>

            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {description}
              </p>
            )}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#071220] shadow-2xl lg:max-w-none">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={image}
                    alt={imageAlt || heading}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#071220]/50 via-transparent to-transparent" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
