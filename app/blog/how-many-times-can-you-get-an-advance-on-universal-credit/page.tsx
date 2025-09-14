import AdsenseAd from "@/components/AdsenseAd";
import RelatedPosts from "@/components/RelatedPosts";
import AffiliateBanner from "@/components/AffiliateBanner";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Many Times Can You Get An Advance On Universal Credit | Moneyalytics",
  description: "UK guide: How Many Times Can You Get An Advance On Universal Credit",
};

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
      <nav className="text-sm text-gray-500 mb-4"><a href="/">Home</a> › <a href="/blog">Blog</a> › How Many Times Can You Get An Advance On Universal Credit</nav>
      <h1 className="text-3xl font-bold mb-4">How Many Times Can You Get An Advance On Universal Credit</h1>

      <AdsenseAd slot="1716130019" format="auto" responsive />

      <div dangerouslySetInnerHTML={ __html: "<p>How Many Times Can You Get An Advance On Universal Credit \u2014 practical guide covering key points, examples, and action steps.</p><h2>Overview</h2><p>Clear overview describing what this topic covers and why it matters.</p><h2>How it works</h2><p>Explanation of the mechanics and steps to follow.</p><h2>Practical tips</h2><ul><li>Tip A</li><li>Tip B</li><li>Tip C</li></ul><h2>FAQ</h2><p>Common questions and short answers.</p><h2>Conclusion</h2><p>Summary and next steps.</p>" } />

      <AdsenseAd slot="1716130019" format="auto" responsive lazy />

      <div className="mt-8">
        <AffiliateBanner image="/images/ads/banner1.jpg" alt="Recommended offer" href="#" />
      </div>

      <div className="mt-8 flex justify-center">
        <AdsenseAd slot="2674505389" width={728} height={90} />
      </div>

      <div className="mt-10">
        <RelatedPosts category="saving" currentSlug="how-many-times-can-you-get-an-advance-on-universal-credit" />
      </div>
    </article>
  );
}
