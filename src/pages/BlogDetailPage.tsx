import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, FileText, User } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { BLOG_ARTICLES } from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface BlogDetailPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ onOpenModal }) => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!post) {
    return (
      <section className="bg-white section-pad">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <h1 className="text-2xl font-bold text-pharma-navy">Article Not Found</h1>
          <p className="text-sm text-slate-600">
            The requested article could not be located. Browse all published insights below.
          </p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Blogs
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEO
        title={`${post.title} | PHARMAC SOUTH`}
        description={post.summary}
        canonical={`https://pharmacsouth.com/blogs/${post.slug}`}
        type="article"
      />

      <article className="bg-white section-pad">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-4 border-b border-slate-200 pb-6">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-pharma-teal hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Industry Blogs
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="font-semibold uppercase tracking-wider text-pharma-teal">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                {post.author}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-pharma-navy leading-tight">
              {post.title}
            </h1>
          </div>

          <div className="space-y-5 text-base text-slate-700 leading-relaxed">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {post.pdfAttachment && (
            <div className="pt-2">
              <a
                href={post.pdfAttachment}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded text-sm font-semibold text-pharma-navy hover:border-pharma-teal"
              >
                <FileText className="w-4 h-4 text-pharma-teal" />
                View Attached Coverage Dossier (PDF)
              </a>
            </div>
          )}

          <div className="bg-pharma-ice border border-slate-200 rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-pharma-navy">
                Attend PHARMAC SOUTH 2027 (08–09 July 2027)
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Connect with industry peers at Chennai Trade Centre.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('visitor')}
              className="px-5 py-2.5 bg-pharma-teal-bright hover:bg-teal-600 text-white text-xs font-semibold uppercase tracking-wider rounded shrink-0 transition-colors"
            >
              Register as Visitor
            </button>
          </div>
        </div>
      </article>
    </>
  );
};

export default BlogDetailPage;
