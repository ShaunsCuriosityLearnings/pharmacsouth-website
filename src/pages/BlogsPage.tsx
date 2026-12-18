import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { BLOG_ARTICLES, BlogArticle } from '../data/pharmacData';

const CATEGORIES = [
  'All',
  'Industry Insights',
  'Schedule M & Compliance',
  'Media Coverage',
] as const;

const BlogsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const leadArticle = BLOG_ARTICLES[0];
  const topDarkCard = BLOG_ARTICLES[1];
  const topQuoteCard = BLOG_ARTICLES[2];

  const isFiltered = activeCategory !== 'All' || searchQuery.trim().length > 0;

  const filteredBlogs = BLOG_ARTICLES.filter((post) => {
    const matchesCat = activeCategory === 'All' || post.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesCat;
    const matchesSearch =
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const recentFeature: BlogArticle | undefined = BLOG_ARTICLES[3];
  const recentGrid: BlogArticle[] = [
    BLOG_ARTICLES[4],
    BLOG_ARTICLES[5],
    BLOG_ARTICLES[6],
    BLOG_ARTICLES[1],
  ].filter(Boolean);

  const splitLeftList: BlogArticle[] = [BLOG_ARTICLES[0], BLOG_ARTICLES[2], BLOG_ARTICLES[4]].filter(
    Boolean
  );
  const splitRightFeature: BlogArticle | undefined = BLOG_ARTICLES[5];

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Pharma Industry Blogs, Schedule M & Press Insights | PHARMAC SOUTH 2027"
        description="Editorial analysis on Revised Schedule M compliance, South Indian CDMO manufacturing corridors, MSME PMS reimbursement, and audited Pharmac South press coverage."
        canonical="https://pharmacsouth.com/blogs"
      />

      <div className="w-full max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-12">
        {/* 1. EDITORIAL HERO TRIO (Lead Split + Stacked Right Cards) */}
        <section
          aria-label="Featured Editorial Coverage"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left 8-Col Lead Story: Title/Excerpt Left + Photo Right */}
          {leadArticle && (
            <Link
              to={`/blogs/${leadArticle.slug}`}
              className="group lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-left border-b lg:border-b-0 pb-6 lg:pb-0 border-slate-200"
            >
              <div className="md:col-span-6 flex flex-col justify-between space-y-4 py-1">
                <div className="space-y-3">
                  <span className="editorial-kicker">{leadArticle.category}</span>
                  <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold font-heading text-pharma-navy group-hover:text-pharma-crimson leading-[1.14] transition-colors">
                    {leadArticle.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-4">
                    {leadArticle.summary}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-pharma-navy">{leadArticle.author}</span>
                  <span>&middot;</span>
                  <span>{leadArticle.date}</span>
                  {leadArticle.readTime && (
                    <>
                      <span>&middot;</span>
                      <span>{leadArticle.readTime}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="md:col-span-6 aspect-[4/3] md:aspect-[5/4] overflow-hidden bg-slate-100 rounded-sm">
                <img
                  src={leadArticle.image || '/assets/images/10-1.webp'}
                  alt={leadArticle.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </Link>
          )}

          {/* Right 4-Col Stacked Editorial Cards */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {topDarkCard && (
              <Link
                to={`/blogs/${topDarkCard.slug}`}
                className="group relative flex-1 min-h-[175px] overflow-hidden bg-pharma-deep rounded-sm p-5 flex flex-col justify-end text-left"
              >
                <img
                  src={topDarkCard.image || '/assets/images/pharma-automation.jpg'}
                  alt={topDarkCard.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/50 to-[#061224]/25"
                  aria-hidden="true"
                />
                <div className="relative z-10 space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300 block">
                    {topDarkCard.category}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-white font-heading leading-snug line-clamp-2">
                    {topDarkCard.title}
                  </h2>
                  <p className="text-[11px] text-slate-300">
                    {topDarkCard.author} &middot; {topDarkCard.date}
                  </p>
                </div>
              </Link>
            )}

            {topQuoteCard && (
              <Link
                to={`/blogs/${topQuoteCard.slug}`}
                className="group flex-1 bg-pharma-ice border border-slate-200/80 rounded-sm p-5 flex flex-col justify-between gap-4 text-left hover:border-pharma-navy/40 transition-colors"
              >
                <blockquote className="text-sm sm:text-[15px] font-serif text-pharma-navy leading-relaxed line-clamp-3">
                  &ldquo;{topQuoteCard.pullQuote || topQuoteCard.summary}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200/80">
                  <div>
                    <p className="text-xs font-bold text-pharma-navy">{topQuoteCard.author}</p>
                    <p className="text-[11px] text-slate-500">{topQuoteCard.date}</p>
                  </div>
                  <span className="text-xs font-semibold text-pharma-cobalt group-hover:text-pharma-crimson inline-flex items-center gap-1 transition-colors">
                    Read <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </section>

        {/* 2. RECENTLY ADDED (Filter Bar + Asymmetric Feature & 2x2 Grid) */}
        <section aria-labelledby="recently-added-heading" className="border-t border-slate-200 pt-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h2
              id="recently-added-heading"
              className="text-lg sm:text-xl font-bold text-pharma-navy font-heading"
            >
              Recently Added
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex flex-wrap gap-3 sm:gap-5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`text-[11px] font-semibold uppercase tracking-wider transition-colors pb-1 border-b-2 ${
                      activeCategory === cat
                        ? 'text-pharma-navy border-pharma-crimson'
                        : 'text-slate-500 border-transparent hover:text-pharma-navy'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-52">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search blog articles"
                  className="w-full h-8 pl-8 pr-3 text-xs bg-pharma-ice border border-slate-200 rounded-sm focus:bg-white focus:outline-none focus:border-pharma-cobalt"
                />
              </div>
            </div>
          </div>

          {isFiltered ? (
            filteredBlogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-left">
                {filteredBlogs.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blogs/${post.slug}`}
                    className="group flex flex-col space-y-3"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100 rounded-sm">
                      <img
                        src={post.image || '/assets/images/7-1.webp'}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-pharma-cobalt">
                        {post.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {post.summary}
                      </p>
                      <p className="text-[11px] text-slate-400 pt-0.5">
                        {post.author} &middot; {post.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center bg-pharma-ice rounded-sm space-y-3">
                <p className="text-sm text-slate-600">
                  No articles matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="text-xs font-semibold text-pharma-cobalt hover:underline"
                >
                  Reset Filters
                </button>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 6-Col Tall Dark Feature */}
              {recentFeature && (
                <Link
                  to={`/blogs/${recentFeature.slug}`}
                  className="group relative lg:col-span-6 min-h-[320px] lg:min-h-[420px] overflow-hidden bg-pharma-deep rounded-sm p-6 sm:p-8 flex flex-col justify-end text-left"
                >
                  <img
                    src={recentFeature.image || '/assets/images/1-1.webp'}
                    alt={recentFeature.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/40 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 space-y-2 max-w-lg">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      {recentFeature.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-heading leading-snug">
                      {recentFeature.title}
                    </h3>
                    <p className="text-xs text-slate-300">
                      {recentFeature.author} &middot; {recentFeature.date}
                    </p>
                  </div>
                </Link>
              )}

              {/* Right 6-Col 2x2 Thumbnail Grid */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                {recentGrid.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blogs/${post.slug}`}
                    className="group flex flex-col space-y-2.5"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100 rounded-sm">
                      <img
                        src={post.image || '/assets/images/4-1.webp'}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug line-clamp-2 transition-colors">
                      {post.title}
                    </h3>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-semibold text-pharma-cobalt uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span>{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 3. SPLIT EDITORIAL LIST (LEFT) + WIDE FEATURE STORY (RIGHT) */}
        {!isFiltered && (
          <section
            aria-label="Editorial Highlights"
            className="border-t border-slate-200 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left"
          >
            {/* Left 5-Col Compact Stacked Story Rows */}
            <div className="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200">
              {splitLeftList.map((post) => (
                <Link
                  key={post.id}
                  to={`/blogs/${post.slug}`}
                  className="group py-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-pharma-cobalt block">
                      {post.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {post.summary}
                    </p>
                    <p className="text-[11px] text-slate-400 pt-0.5">
                      {post.author} &middot; {post.date}
                    </p>
                  </div>
                  <div className="w-24 sm:w-28 aspect-[4/3] shrink-0 overflow-hidden bg-slate-100 rounded-sm">
                    <img
                      src={post.image || '/assets/images/7-1.webp'}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>
              ))}
            </div>

            {/* Right 7-Col Wide Feature Story (Headline Above Large Photo) */}
            {splitRightFeature && (
              <Link
                to={`/blogs/${splitRightFeature.slug}`}
                className="group lg:col-span-7 space-y-4"
              >
                <div className="space-y-2">
                  <span className="editorial-kicker">{splitRightFeature.category}</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug transition-colors">
                    {splitRightFeature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                    {splitRightFeature.summary}
                  </p>
                </div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 rounded-sm">
                  <img
                    src={splitRightFeature.image || '/assets/images/pavilion-02.jpg'}
                    alt={splitRightFeature.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </Link>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default BlogsPage;
