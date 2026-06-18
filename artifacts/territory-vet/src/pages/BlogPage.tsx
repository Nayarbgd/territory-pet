import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogCard } from "@/components/BlogCard";
import { getAllPosts } from "@/lib/posts";

const posts = getAllPosts();

export default function BlogPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="pt-40 pb-16 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold text-primary mb-4">
            Pet Care Blog
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-card-foreground mb-4 leading-tight">
            Advice From Our Vets
          </h1>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Practical guides and expert tips for pet owners in Dubai.
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16 bg-white flex-grow">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
