
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#FFFAEF] px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">

        <p className="text-8xl font-extrabold text-[#14583F]">
          404
        </p>

        <h1 className="mt-6 text-3xl font-bold text-[#192E25] md:text-4xl">
          Oops! This page could not be found.
        </h1>

        <p className="mt-5 text-lg leading-8 text-[#192E25]">
          The page you are looking for may have been moved,
          renamed, or may not exist.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#14583F] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#104832]"
          >
            Back to Home
          </Link>

          <Link
            href="/stores"
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#14583F] px-7 py-3 font-semibold text-[#14583F] transition-colors hover:bg-[#14583F] hover:text-white"
          >
            Find a Store
          </Link>
        </div>

      </div>
    </section>
  );
}
