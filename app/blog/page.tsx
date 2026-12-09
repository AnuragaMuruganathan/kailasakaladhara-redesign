import type { Metadata } from "next";
import BlogExplorer from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on classical dance, Carnatic music, Tanjore painting, karate and studio rentals in Bangalore.",
};

export default function Blog() {
  return (
    <section className="sec blogsec" aria-labelledby="h-blog">
      <div className="wrap blog__wrap">
        <div className="blog__head">
          <h1 id="h-blog" className="h-display h-display--md" data-reveal>
            Blog
          </h1>
          <p className="lead" data-reveal>
            Notes on dance, music, art and practice from Kailasa Kaladhara.
          </p>
        </div>
        <BlogExplorer />
      </div>
    </section>
  );
}
