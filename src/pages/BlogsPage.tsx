import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { BLOG_ARTICLES } from '../data/pharmacData';

const BlogsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Industry Insights & Blogs | PHARMAC SOUTH 2027"
        description="Articles on Revised Schedule M, South Indian CDMO manufacturing corridors, nutraceutical innovation, and cleanroom engineering."
        canonical="https://pharmacsouth.com/blogs"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Editorial &amp; Technical Briefings
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Industry Blogs</h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Analysis and practical perspectives for Southern India&apos;s pharmaceutical and
            nutraceutical manufacturing leadership.
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_ARTICLES.map((post) => (
              <article
                key={post.slug}
                className="border border-slate-200 rounded-md overflow-hidden flex flex-col justify-between bg-white"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-pharma-teal uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-pharma-navy leading-snug">
                    <Link to={`/blogs/${post.slug}`} className="hover:text-pharma-teal">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.summary}</p>
                </div>
                <div className="px-6 py-4 bg-pharma-ice border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{post.author}</span>
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-pharma-navy hover:text-pharma-teal"
                  >
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogsPage;
