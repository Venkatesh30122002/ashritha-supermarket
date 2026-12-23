
import SectionHeading from "@/components/common/SectionHeading";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy Policy | Ashritha Supermarket",
  description:
    "Read the Ashritha Supermarket website privacy notice and understand how the informational website is designed to work.",
};
export default function PrivacyPage() {
  return (
    <>
      {/* Privacy Introduction */}
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            level="h1"
            eyebrow="Your privacy"
            title="Privacy Policy"
            description="Learn about the information practices of the Ashritha Supermarket website."
            align="center"
          />
        </div>
      </section>

      {/* Privacy Content */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-4xl">

          <p className="mb-8 rounded-xl bg-[#FFF1C9] p-5 text-sm font-semibold text-[#192E25]">
            Draft policy — requires review and approval by
            Ashritha Group before publication.
          </p>

          <div className="space-y-10">

            <section>
              <h2 className="text-2xl font-bold text-[#14583F]">
                1. Introduction
              </h2>

              <p className="mt-4 leading-8 text-[#192E25]">
                This Privacy Policy describes the intended
                information practices of the Ashritha Supermarket
                informational website, part of Ashritha Group.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#14583F]">
                2. Information Collection
              </h2>

              <p className="mt-4 leading-8 text-[#192E25]">
                The planned website is a static informational
                website. It does not provide customer accounts,
                online ordering, checkout, shopping lists or
                contact forms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#14583F]">
                3. Information Storage
              </h2>

              <p className="mt-4 leading-8 text-[#192E25]">
                The website is not designed to store customer
                personal information or shopping-list information
                in a database.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#14583F]">
                4. Search Functionality
              </h2>

              <p className="mt-4 leading-8 text-[#192E25]">
                The store search is designed to filter the
                publicly displayed sample store information
                within the visitor&apos;s browser.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#14583F]">
                5. Third-Party Services
              </h2>

              <p className="mt-4 leading-8 text-[#192E25]">
  The store search is designed to filter the
  publicly displayed sample store information
  within the visitor&apos;s browser.
</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#14583F]">
                6. Contact Information
              </h2>

              <p className="mt-4 leading-8 text-[#192E25]">
                Official privacy-related contact information
                will be added after approval by Ashritha Group.
              </p>
            </section>

          </div>
        </div>
      </section>
    </>
  );
}
