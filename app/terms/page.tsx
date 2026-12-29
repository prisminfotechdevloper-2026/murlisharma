import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

const title = "नियम एवं शर्तें (Terms & Conditions)";
const description =
  "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में पूजा, हवन व ऑनलाइन अनुष्ठान बुकिंग से संबंधित नियम एवं शर्तें।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/terms`,
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "नियम एवं शर्तें", path: "/terms" },
        ])}
      />
      <Breadcrumbs currentLabel="नियम एवं शर्तें" />
      <section className="site-container py-10 sm:py-12 space-y-6">
        <div className="max-w-4xl space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-saffron">
            Service Guidelines
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
            नियम एवं शर्तें (Terms & Conditions)
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            अंतिम अपडेट: 2026 | पंडित मुरली मनोहर शर्मा जी, नलखेड़ा
          </p>
        </div>

        <div className="space-y-5 text-sm sm:text-base text-ink/90 leading-relaxed">
          <div className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-brand">
              1. पूजा व हवन बुकिंग (Slot & Sankalp Confirmation)
            </h2>
            <p>
              प्रत्येक पूजा, हवन और विशेष अनुष्ठान पूर्व निर्धारित मुहूर्त एवं
              दैनिक स्लॉट उपलब्धता के अनुसार संपन्न किया जाता है। ऑनलाइन या
              ऑफलाइन संकल्प हेतु तिथि व समय फोन/WhatsApp पर सुनिश्चित किया जाता है।
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-brand">
              2. दक्षिणा एवं सामग्री व्यवस्था (Dakshina & Samagri)
            </h2>
            <p>
              हवन प्रकार (सामान्य, विशेष, महाविशेष या लाल मिर्च हवन) के अनुसार
              संपूर्ण वैदिक पूजन सामग्री मंदिर व्यवस्था से उपलब्ध कराई जाती है।
              बदलाव या तिथि पुनर्निर्धारण (Rescheduling) हेतु कम से कम 24 घंटे पूर्व
              सूचना देना आवश्यक है।
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-brand">
              3. आध्यात्मिक एवं वैदिक परामर्श (Spiritual Disclaimer)
            </h2>
            <p>
              समस्त पूजा, हवन, कुंडली विश्लेषण व उपाय सनातन वैदिक परंपरा व धार्मिक
              आस्था पर आधारित हैं। यह किसी कानूनी, चिकित्सीय या वित्तीय पेशेवर
              सलाह का स्थान नहीं लेते।
            </p>
          </div>
        </div>
        </div>
      </section>
    </PageShell>
  );
}
