import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, FileText, Share2, Check } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { BLOG_ARTICLES, EVENT_DETAILS } from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface BlogDetailPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ onOpenModal }) => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const post = BLOG_ARTICLES.find((a) => a.slug === slug || a.id === slug);
  const recentPosts = BLOG_ARTICLES.filter((a) => a.slug !== post?.slug).slice(0, 4);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  if (!post) {
    return (
      <section className="bg-white section-pad">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <h1 className="text-2xl font-bold text-pharma-navy font-heading">Article Not Found</h1>
          <p className="text-sm text-slate-600">
            The requested article could not be located. Browse all published insights below.
          </p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-cobalt hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to All Blogs
          </Link>
        </div>
      </section>
    );
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: post.title,
        description: post.summary,
        author: { '@type': 'Organization', name: post.author },
        publisher: { '@type': 'Organization', name: EVENT_DETAILS.organizer },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pharmacsouth.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://pharmacsouth.com/blogs' },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `https://pharmacsouth.com/blogs/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title={`${post.title} | PHARMAC SOUTH`}
        description={post.summary}
        canonical={`https://pharmacsouth.com/blogs/${post.slug}`}
        type="article"
        schema={articleSchema}
      />

      {/* Editorial Article Header */}
      <header className="bg-pharma-warm border-b border-slate-200 py-12 sm:py-16">
        <div className="editorial-container space-y-4 text-left">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-pharma-cobalt hover:text-pharma-navy transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Industry Insights
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600 pt-1">
            <span className="font-semibold text-pharma-cobalt">{post.category}</span>
            <span>&middot;</span>
            <span>{post.date}</span>
            <span>&middot;</span>
            <span>By {post.author}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[2.5rem] font-bold text-pharma-navy font-heading max-w-4xl leading-[1.15]">
            {post.title}
          </h1>
        </div>
      </header>

      {/* Long-Form Editorial Reading Grid */}
      <div className="editorial-container py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-start">
        <article className="lg:col-span-8 space-y-8">
          <p className="text-lg sm:text-xl font-serif italic text-pharma-navy leading-relaxed border-l-2 border-pharma-crimson pl-5 py-1">
            {post.summary}
          </p>

          <div className="space-y-5 text-[15.5px] sm:text-base text-slate-700 leading-[1.8] max-w-prose">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {post.pdfAttachment && (
            <div className="p-6 bg-pharma-ice border border-slate-200 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-pharma-cobalt">Primary Document</p>
                <h3 className="text-base font-bold text-pharma-navy font-heading">
                  Official Press &amp; Coverage Dossier (PDF)
                </h3>
              </div>
              <a
                href={post.pdfAttachment}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-semibold rounded-sm inline-flex items-center gap-2 shrink-0 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-amber-300" />
                <span>Open PDF Dossier</span>
              </a>
            </div>
          )}

          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs text-slate-500">
                  #{tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="h-9 px-4 border border-slate-300 hover:border-pharma-navy bg-white text-xs font-semibold rounded-sm text-pharma-navy inline-flex items-center gap-2 transition-colors"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </article>

        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-pharma-navy text-white rounded-sm p-6 sm:p-7 space-y-4">
            <p className="text-xs font-semibold text-amber-300">{EVENT_DETAILS.dates}</p>
            <h3 className="text-lg font-bold font-heading leading-snug">
              Join Pharmac South 2027
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">{EVENT_DETAILS.venue}</p>
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal('exhibitor')}
                className="w-full h-10 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs font-semibold rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Book Exhibitor Stall</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('visitor')}
                className="w-full h-10 bg-white text-pharma-navy hover:bg-slate-100 text-xs font-semibold rounded-sm transition-colors"
              >
                Claim Free Visitor Pass
              </button>
            </div>
          </div>

          <div className="space-y-4 border-t border-slate-200 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Further Reading
            </h2>
            <div className="divide-y divide-slate-200">
              {recentPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  to={`/blogs/${rp.slug}`}
                  className="block group py-3.5 first:pt-0 last:pb-0"
                >
                  <span className="text-[11px] font-semibold text-pharma-cobalt">
                    {rp.category}
                  </span>
                  <h3 className="text-sm font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug mt-1 transition-colors">
                    {rp.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogDetailPage;
