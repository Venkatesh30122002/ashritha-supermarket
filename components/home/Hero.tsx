
import Button from "@/components/common/Button";
import { homeContent } from "@/data/content";

export default function Hero() {
  const content = homeContent.hero;

  return (
    <section className="overflow-hidden bg-[#FFFAEF] px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        <div>
          <p className="mb-5 font-bold uppercase tracking-widest text-[#B63824]">
            {content.eyebrow}
          </p>

          <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-[#14583F] md:text-6xl">
            {content.title}
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#192E25]">
            {content.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/stores">
              {content.primaryButton}
            </Button>

            <Button href="/departments" variant="secondary">
              {content.secondaryButton}
            </Button>
          </div>
        </div>

        <div
          className="flex min-h-[320px] items-center justify-center rounded-3xl bg-gradient-to-br from-[#E6F0E8] to-[#FFBF38] p-8 md:min-h-[450px]"
          aria-label="Supermarket photography will be added here"
        >
          <div className="text-center">
            <span className="text-8xl" aria-hidden="true">
              🥬
            </span>

            <p className="mt-5 text-2xl font-bold text-[#14583F]">
              Fresh choices for everyday living
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
