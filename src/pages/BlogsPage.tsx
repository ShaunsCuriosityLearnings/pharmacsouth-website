import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, FileText } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { BLOG_ARTICLES } from '../data/pharmacData';

const BlogsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Industry Insights', 'Schedule M & Compliance', 'Media Coverage'];
  const featured = BLOG_ARTICLES[0];

  const filteredBlogs = BLOG_ARTICLES.filter((post) => {
    const matchesCat = activeCategory === 'All' || post.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const showFeaturedBanner = Boolean(featured && !searchQuery && activeCategory === 'All');
  const listArticles = showFeaturedBanner ? filteredBlogs.slice(1) : filteredBlogs;

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Industry Insights & Blogs | PHARMAC SOUTH 2027"
        description="Editorial analysis on Revised Schedule M, South Indian CDMO manufacturing corridors, nutraceutical innovation, MSME PMS reimbursement, and press coverage."
        canonical="https://pharmacsouth.com/blogs"
      />

      {/* 1. TRADE JOURNAL HEADER */}
      <section className="bg-pharma-warm border-b border-slate-200 py-14 sm:py-18">
        <div className="editorial-container space-y-3 text-left max-w-3xl">
          <span className="editorial-kicker">Industry Briefings</span>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-pharma-navy font-heading leading-[1.12]">
            Insights, Schedule M Updates &amp; Press Highlights
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Analysis, regulatory guides, MSME reimbursement frameworks, and media recaps for
            Southern India&apos;s pharmaceutical leadership.
          </p>
        </div>
      </section>

      <div className="editorial-container py-12 sm:py-14 space-y-12">
        {/* 2. LEAD COVER ARTICLE */}
        {showFeaturedBanner && featured && (
          <Link
            to={`/blogs/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left border-b border-slate-200 pb-12"
          >
            <div className="lg:col-span-6 aspect-[16/10] overflow-hidden bg-slate-100 rounded-sm">
              <img
                src="/assets/images/10-1.webp"
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-pharma-cobalt">{featured.category}</span>
                <span>&middot;</span>
                <span>{featured.date}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug transition-colors">
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {featured.summary}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-pharma-navy group-hover:text-pharma-crimson transition-colors">
                <span>Read Full Article</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        )}

        {/* 3. FILTER & SEARCH BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors ${
                  activeCategory === cat
                    ? 'bg-pharma-navy text-white border-pharma-navy'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Schedule M, CDMO, MSME..."
              aria-label="Search articles"
              className="w-full h-9 pl-9 pr-3 bg-white border border-slate-300 rounded-sm text-xs focus:outline-none focus:border-pharma-navy"
            />
          </div>
        </div>

        {/* 4. EDITORIAL ARTICLE LIST (Clean Hairline Rows) */}
        {listArticles.length > 0 ? (
          <div className="divide-y divide-slate-200 border-b border-slate-200 text-left">
            {listArticles.map((post) => (
              <Link
                key={post.slug}
                to={`/blogs/${post.slug}`}
                className="group py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline hover:bg-pharma-warm/40 px-2 -mx-2 transition-colors"
              >
                <div className="lg:col-span-3 space-y-1 text-xs">
                  <span className="font-semibold text-pharma-cobalt block">{post.category}</span>
                  <span className="text-slate-500 block">{post.date}</span>
                </div>

                <div className="lg:col-span-7 space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.summary}</p>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end items-center gap-2 text-xs font-semibold text-pharma-navy group-hover:text-pharma-crimson">
                  {post.pdfAttachment && <FileText className="w-3.5 h-3.5 text-pharma-cobalt" />}
                  <span>Read &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center bg-pharma-ice rounded-sm space-y-2">
            <p className="text-sm font-semibold text-pharma-navy">
              No articles matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="text-xs font-semibold text-pharma-cobalt underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogsPage;
