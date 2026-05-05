import { Navbar } from "@/components/Navbar";
import { Hero } from "./sections/Hero";
import { AuthorityStrip } from "./sections/AuthorityStrip";
import { FeaturedContent } from "./sections/FeaturedContent";
import { ReelsShowcase } from "./sections/ReelsShowcase";
import { About } from "./sections/About";
import { BrandCollaboration } from "./sections/BrandCollaboration";
import { SocialIntegration } from "./sections/SocialIntegration";
import { SocialProof } from "./sections/SocialProof";
import { ShopPlaceholder } from "./sections/ShopPlaceholder";
import { BlogPlaceholder } from "./sections/BlogPlaceholder";
import { Footer } from "./sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AuthorityStrip />
        <FeaturedContent />
        <ReelsShowcase />
        <div id="about">
          <About />
        </div>
        <BrandCollaboration />
        <SocialIntegration />
        <SocialProof />
        <div id="shop">
          <ShopPlaceholder />
        </div>
        <div id="blog">
          <BlogPlaceholder />
        </div>
        <Footer />
      </main>
    </>
  );
}
