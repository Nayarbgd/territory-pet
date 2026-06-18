import { useParams, Link } from "wouter";
import ReactMarkdown from "react-markdown";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getPostBySlug, formatDate } from "@/lib/posts";
import { ArrowLeft, Calendar, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const WA_BLOG_URL =
  "https://wa.me/971561104747?text=" +
  encodeURIComponent(
    "Hi 🐾 I have a question about my pet. Can you help me?"
  );

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="min-h-[100dvh] flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center py-32 md:py-40 px-4">
          <div className="text-center">
            <h1 className="font-serif text-3xl md:text-4xl text-card-foreground mb-4">
              Post Not Found
            </h1>
            <p className="text-muted-foreground mb-8">
              This article doesn't exist or may have been moved.
            </p>
            <Link href="/blog">
              <Button className="rounded-full">Back to Blog</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Breadcrumb */}
        <div className="bg-background border-b border-border pt-20 md:pt-24">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl py-4">
            <nav
              className="flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-primary transition-colors shrink-0">
                Home
              </Link>
              <ChevronRight size={14} className="shrink-0" />
              <Link
                href="/blog"
                className="hover:text-primary transition-colors shrink-0"
              >
                Blog
              </Link>
              <ChevronRight size={14} className="shrink-0" />
              <span className="text-card-foreground font-medium line-clamp-1 min-w-0">
                {post.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Post Header */}
        <header className="bg-background pb-8 md:pb-10 pt-6 md:pt-8">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-4 md:mb-5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-muted text-primary text-xs font-semibold rounded-full px-3 py-1 uppercase tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-card-foreground leading-tight mb-5 md:mb-6">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 md:gap-5 text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readingTime}
              </span>
            </div>
          </div>
        </header>

        {/* Post Body */}
        <article className="bg-white py-10 md:py-12">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="prose prose-base md:prose-lg max-w-none prose-headings:font-serif prose-headings:text-card-foreground prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-card-foreground prose-li:text-muted-foreground prose-hr:border-border">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>

            {/* Back to blog */}
            <div className="mt-10 md:mt-12 pt-8 border-t border-border">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all min-h-[44px]"
              >
                <ArrowLeft size={16} />
                Back to Blog
              </Link>
            </div>
          </div>
        </article>

        {/* CTA Banner */}
        <section className="bg-primary py-14 md:py-16 px-4">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white mb-4 leading-tight">
              Have questions about your pet's health?
            </h2>
            <p className="text-white/80 text-base md:text-lg mb-8 font-light">
              Talk to our team — we're here for you and your pet, every day.
            </p>
            <a href={WA_BLOG_URL} target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-5 md:py-6 text-base md:text-lg font-semibold transition-transform hover:scale-105 min-h-[52px]">
                Chat with Our Vets
              </Button>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
