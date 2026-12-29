import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

const title = "गोपनीयता नीति (Privacy Policy)";
const description =
  "पंडित मुरली मनोहर शर्मा जी की वेबसाइट पर पूजा, हवन व संकल्प बुकिंग हेतु साझा की गई व्यक्तिगत जानकारी की गोपनीयता नीति।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/privacy-policy`,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "गोपनीयता नीति", path: "/privacy-policy" },
        ])}
      />
      <Breadcrumbs currentLabel="गोपनीयता नीति" />
      <section className="site-container py-10 sm:py-12 space-y-6">
        <div className="max-w-4xl space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-saffron">
            Privacy & Sankalp Confidentiality
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
            गोपनीयता नीति (Privacy Policy)
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            अंतिम अपडेट: 2026 | माँ बगलामुखी हवन पूजा, नलखेड़ा
          </p>
        </div>

        <div className="space-y-5 text-sm sm:text-base text-ink/90 leading-relaxed">
          <div className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-brand">
              1. जानकारी का संग्रह (Information Collected)
            </h2>
            <p>
              पूजा, हवन, अनुष्ठान या कुंडली विश्लेषण की बुकिंग करते समय आप केवल
              आवश्यक विवरण जैसे नाम, गोत्र, संपर्क नंबर (फोन/WhatsApp), शहर व
              संकल्प संबंधी जानकारी स्वेच्छा से साझा करते हैं।
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-brand">
              2. जानकारी का उपयोग व गोपनीयता (Confidentiality)
            </h2>
            <p>
              आपका नाम, गोत्र, जन्म विवरण और पूजा का उद्देश्य (जैसे कोर्ट केस,
              शत्रु बाधा निवारण, पारिवारिक या व्यावसायिक संकल्प) पूर्णतः गोपनीय
              रखा जाता है। इसे किसी तीसरे पक्ष को बेचा या साझा नहीं किया जाता।
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-brand">
              3. एनालिटिक्स एवं संपर्क (Analytics & Contact)
            </h2>
            <p>
              साइट के प्रदर्शन को बेहतर बनाने हेतु सामान्य विज़िट आँकड़े (Google
              Analytics) उपयोग किए जा सकते हैं। किसी भी प्रश्न या जानकारी हटाने के
              अनुरोध के लिए आप{" "}
              <a
                href="mailto:sharmamurli758@gmail.com"
                className="font-bold text-brand underline decoration-gold underline-offset-4"
              >
                sharmamurli758@gmail.com
              </a>{" "}
              या +91 9993438840 पर संपर्क कर सकते हैं।
            </p>
          </div>
        </div>
        </div>
      </section>
    </PageShell>
  );
}
