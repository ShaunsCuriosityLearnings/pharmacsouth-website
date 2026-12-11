import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Share2,
  Check,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { BLOG_ARTICLES, EVENT_DETAILS } from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface BlogDetailPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const renderFormattedText = (text: string): React.ReactNode => {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const url = match[2];
    const isExternal = url.startsWith('http://') || url.startsWith('https://');
    if (isExternal) {
      parts.push(
        <a
          key={match.index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-pharma-cobalt hover:text-pharma-crimson font-semibold underline underline-offset-4 transition-colors"
        >
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link
          key={match.index}
          to={url}
          className="text-pharma-cobalt hover:text-pharma-crimson font-semibold underline underline-offset-4 transition-colors"
        >
          {label}
        </Link>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
};

const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ onOpenModal }) => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const post = BLOG_ARTICLES.find((a) => a.slug === slug || a.id === slug);
  const morePosts = BLOG_ARTICLES.filter((a) => a.slug !== post?.slug).slice(0, 4);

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
            The requested article could not be located. Browse all published articles below.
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

  const canonicalUrl = `https://pharmacsouth.com/blogs/${post.slug}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.title);

  const shareLinks = {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    x: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
  };

  const schemaGraph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription || post.summary,
      author: { '@type': 'Organization', name: post.author },
      publisher: { '@type': 'Organization', name: EVENT_DETAILS.organizer },
      mainEntityOfPage: canonicalUrl,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pharmacsouth.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://pharmacsouth.com/blogs' },
        { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
      ],
    },
  ];

  if (post.faq && post.faq.length > 0) {
    schemaGraph.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': schemaGraph,
  };

  const ctaTarget: ModalTab = post.ctaType === 'visitor' ? 'visitor' : 'exhibitor';
  const hasSections = Boolean(post.sections && post.sections.length > 0);
  const openingParagraph = hasSections
    ? post.sections![0].paragraphs[0]
    : post.content[0];

  return (
    <div className="bg-white min-h-screen relative">
      <SEO
        title={post.seoTitle || `${post.title} | PHARMAC SOUTH`}
        description={post.metaDescription || post.summary}
        canonical={canonicalUrl}
        type="article"
        schema={articleSchema}
      />

      {/* Sticky Left Share Rail on Wide Desktop */}
      <aside
        aria-label="Share article"
        className="hidden xl:flex flex-col gap-2.5 fixed left-5 top-44 z-30"
      >
        <a
          href={shareLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className="w-9 h-9 rounded-full bg-pharma-navy hover:bg-pharma-cobalt text-white flex items-center justify-center shadow-sm transition-colors"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href={shareLinks.x}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className="w-9 h-9 rounded-full bg-pharma-navy hover:bg-pharma-cobalt text-white flex items-center justify-center shadow-sm transition-colors text-xs font-bold"
        >
          X
        </a>
        <a
          href={shareLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          className="w-9 h-9 rounded-full bg-pharma-navy hover:bg-pharma-cobalt text-white flex items-center justify-center shadow-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Article link copied' : 'Copy article link'}
          className="w-9 h-9 rounded-full bg-pharma-ice border border-slate-300 hover:border-pharma-navy text-pharma-navy flex items-center justify-center shadow-sm transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Share2 className="w-4 h-4" />}
        </button>
      </aside>

      {/* 1. CENTERED EDITORIAL ARTICLE HEADER */}
      <header className="border-b border-slate-200 pt-10 sm:pt-14 pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
            <Link to="/blogs" className="font-semibold text-pharma-cobalt hover:underline">
              {post.category}
            </Link>
            <span>&middot;</span>
            <span>{post.date}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold font-heading text-pharma-navy leading-[1.12] max-w-3xl mx-auto">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {post.subtitle || post.summary}
          </p>

          <p className="text-xs font-medium text-slate-500">
            By <span className="font-semibold text-pharma-navy">{post.author}</span>
            {post.readTime ? ` · ${post.readTime}` : ''}
          </p>

          {/* Centered Lead Photograph */}
          <figure className="pt-3 space-y-2">
            <div className="aspect-[16/9] overflow-hidden bg-slate-100 rounded-sm">
              <img
                src={post.image || '/assets/images/10-1.webp'}
                alt={post.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
            {post.imageCaption && (
              <figcaption className="text-xs text-slate-500 max-w-2xl mx-auto">
                {post.imageCaption}
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* 2. LONG-FORM EDITORIAL BODY + LEFT SIDEBAR */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-8 text-left order-2 lg:order-1">
          <div className="border-t border-slate-200 pt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                More from Pharmac South
              </span>
              <Link to="/blogs" className="text-xs font-semibold text-pharma-cobalt hover:underline">
                Read all &rarr;
              </Link>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {morePosts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blogs/${rel.slug}`}
                  className="group py-3.5 flex items-start gap-3"
                >
                  <div className="w-16 h-12 shrink-0 overflow-hidden bg-slate-100 rounded-sm">
                    <img
                      src={rel.image || '/assets/images/7-1.webp'}
                      alt={rel.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-bold text-pharma-navy group-hover:text-pharma-crimson leading-snug line-clamp-2 transition-colors">
                      {rel.title}
                    </p>
                    <p className="text-[11px] text-slate-500">{rel.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Contextual Event Registration Box */}
          <div className="bg-pharma-navy text-white rounded-sm p-6 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              {EVENT_DETAILS.dates} &middot; Chennai
            </p>
            <h3 className="text-lg font-bold font-heading leading-snug">
              {ctaTarget === 'visitor'
                ? 'Attend Pharmac South 2027 in Chennai'
                : 'Exhibit at Pharmac South 2027'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {ctaTarget === 'visitor'
                ? 'Pre-register for complimentary B2B trade admission across 5,000 sqm at Hall 3A & 3B, Chennai Trade Centre.'
                : 'Connect with 10,000+ pharma decision-makers, plant heads, and CDMO buyers across South India.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenModal(ctaTarget)}
              className="w-full h-10 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>
                {ctaTarget === 'visitor' ? 'Claim Free Visitor Pass' : 'Book Exhibitor Stall'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>

        {/* Right Long-Form Article Body (8 cols) */}
        <article className="lg:col-span-8 space-y-7 text-left order-1 lg:order-2">
          {/* Mobile/Tablet Share Row */}
          <div className="flex xl:hidden flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-pharma-cobalt"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Blogs</span>
            </Link>
            <div className="flex items-center gap-2">
              <a
                href={shareLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="px-2.5 py-1.5 rounded-sm bg-pharma-ice text-pharma-navy text-xs font-medium"
              >
                LinkedIn
              </a>
              <a
                href={shareLinks.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="px-2.5 py-1.5 rounded-sm bg-pharma-ice text-pharma-navy text-xs font-medium"
              >
                X
              </a>
              <a
                href={shareLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="px-2.5 py-1.5 rounded-sm bg-pharma-ice text-pharma-navy text-xs font-medium"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? 'Article link copied' : 'Copy article link'}
                className="px-2.5 py-1.5 rounded-sm border border-slate-300 text-pharma-navy text-xs font-medium inline-flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-700" /> : <Share2 className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Drop-Cap Opening Paragraph */}
          {openingParagraph && (
            <p className="text-base sm:text-[17px] text-slate-800 leading-[1.85] first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-pharma-navy">
              {renderFormattedText(openingParagraph)}
            </p>
          )}

          {/* Structured Sections or Remaining Content Paragraphs */}
          {hasSections ? (
            <div className="space-y-7">
              {post.sections!.map((sec, sIdx) => {
                const paras = sIdx === 0 ? sec.paragraphs.slice(1) : sec.paragraphs;
                return (
                  <section key={sec.heading} className="space-y-3.5">
                    <h2 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading pt-2">
                      {sec.heading}
                    </h2>
                    {paras.map((para, pIdx) => (
                      <p key={pIdx} className="text-base sm:text-[17px] text-slate-800 leading-[1.85]">
                        {renderFormattedText(para)}
                      </p>
                    ))}
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="space-y-5">
              {post.content.slice(1).map((para, idx) => (
                <p key={idx} className="text-base sm:text-[17px] text-slate-800 leading-[1.85]">
                  {renderFormattedText(para)}
                </p>
              ))}
            </div>
          )}

          {/* Optional Editorial Pull Quote */}
          {post.pullQuote && (
            <blockquote className="border-l-2 border-pharma-crimson pl-5 py-1.5 my-6 font-serif italic text-lg sm:text-xl text-pharma-navy leading-relaxed">
              &ldquo;{post.pullQuote}&rdquo;
            </blockquote>
          )}

          {/* Optional Key Takeaways */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <div className="bg-pharma-ice border border-slate-200 rounded-sm p-6 space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-pharma-navy font-heading">
                Key Takeaways
              </h2>
              <ul className="space-y-2 text-sm text-slate-700">
                {post.keyTakeaways.map((tk) => (
                  <li key={tk} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-pharma-cobalt shrink-0 mt-2" />
                    <span>{tk}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Optional PDF Attachment */}
          {post.pdfAttachment && (
            <div className="p-5 bg-pharma-ice border border-slate-200 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-pharma-cobalt">Official Document</p>
                <p className="text-sm font-bold text-pharma-navy mt-0.5">
                  Download Attached Coverage Dossier (PDF)
                </p>
              </div>
              <a
                href={post.pdfAttachment}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-semibold rounded-sm inline-flex items-center gap-2 shrink-0 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open PDF</span>
              </a>
            </div>
          )}

          {/* Optional Article FAQ */}
          {post.faq && post.faq.length > 0 && (
            <div className="border-t border-slate-200 pt-7 space-y-4">
              <h2 className="text-lg sm:text-xl font-bold text-pharma-navy font-heading">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {post.faq.map((item) => (
                  <div key={item.q} className="py-4 space-y-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-pharma-navy font-heading">
                      {item.q}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-pharma-ice border border-slate-200 rounded-sm text-xs text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogDetailPage;
