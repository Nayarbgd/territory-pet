import { Link } from "wouter";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { type Post, formatDate } from "@/lib/posts";

interface BlogCardProps {
  post: Post;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article
      data-testid={`card-blog-${post.slug}`}
      className="bg-white rounded-2xl shadow-sm border border-border p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
      {/* Tag */}
      <div className="mb-3">
        <span className="inline-block bg-muted text-primary text-xs font-semibold rounded-full px-3 py-1 uppercase tracking-wide">
          {post.tags[0]}
        </span>
      </div>

      {/* Title */}
      <h2 className="font-serif text-xl text-card-foreground mt-1 mb-2 leading-snug">
        {post.title}
      </h2>

      {/* Excerpt */}
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-grow mb-4">
        {post.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {post.readingTime}
          </span>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all"
          data-testid={`link-read-more-${post.slug}`}
        >
          Read More <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
