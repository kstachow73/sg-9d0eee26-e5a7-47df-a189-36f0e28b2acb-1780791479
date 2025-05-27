
import dynamic from "next/dynamic";
import ClientOnly from "@/components/ClientOnly";

const NewsletterSignup = dynamic(() => import("@/components/newsletter/NewsletterSignup"), { ssr: false });

export default function NewsletterSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="max-w-3xl mx-auto bg-sage-50/50 p-8 rounded-xl shadow-sm border border-sage-100">
          <ClientOnly>
            <NewsletterSignup />
          </ClientOnly>
        </div>
      </div>
    </section>
  );
}
