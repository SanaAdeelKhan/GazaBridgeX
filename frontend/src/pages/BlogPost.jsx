// frontend/src/pages/BlogPost.jsx
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/blog';
import colors from '../theme/colors';
import { useAppTranslation } from '../hooks/useAppTranslation';
import SEO from '../components/SEO';

const INLINE_TOKEN = /(\[[^\]]+\]\([^)]+\)|\[\d+\]|\*\*[^*]+\*\*)/g;

// Renders inline markup: [text](/path) link, [n] footnote, **bold**
function renderInline(text) {
  return text.split(INLINE_TOKEN).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return /^https?:/.test(href)
        ? <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold underline" style={{ color: colors.gold }}>{label}</a>
        : <Link key={i} to={href} className="font-semibold underline" style={{ color: colors.gold }}>{label}</Link>;
    }
    const note = part.match(/^\[(\d+)\]$/);
    if (note) {
      return (
        <sup key={i}>
          <a href={`#source-${note[1]}`} className="font-semibold" style={{ color: colors.gold }}>[{note[1]}]</a>
        </sup>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i} style={{ color: colors.headingDark }}>{bold[1]}</strong>;
    return part;
  });
}

function PostBody({ content }) {
  const blocks = typeof content === 'string'
    ? content.split('\n\n').map(text => ({ type: 'p', text }))
    : content;

  return blocks.map((block, index) => {
    if (block.type === 'h2') {
      return (
        <h2 key={index} className="text-2xl md:text-3xl font-bold mt-12 mb-4" style={{ color: colors.headingDark }}>
          {block.text}
        </h2>
      );
    }
    if (block.type === 'ul') {
      return (
        <ul key={index} className="list-disc ps-6 mb-6 space-y-2 text-lg" style={{ color: colors.body }}>
          {block.items.map((item, i) => <li key={i} className="leading-relaxed">{renderInline(item)}</li>)}
        </ul>
      );
    }
    return (
      <p key={index} className="leading-relaxed mb-6 text-lg" style={{ color: colors.body }}>
        {renderInline(block.text)}
      </p>
    );
  });
}

export default function BlogPost() {
  const { t } = useAppTranslation();
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <SEO title="Post Not Found" />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4" style={{ color: colors.headingDark }}>{t('landing.postNotFound')}</h1>
          <Link to="/blog" className="font-semibold" style={{ color: colors.gold }}>
            {t('landing.backToBlog')}
          </Link>
        </div>
      </div>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: post.ogImage ? `https://gazabridge.netlify.app${post.ogImage}` : 'https://gazabridge.netlify.app/og-image.png',
    author: { '@type': 'Person', name: post.authorName || post.author, ...(post.authorUrl && { url: post.authorUrl }) },
    publisher: { '@type': 'Organization', name: 'GazaBridge', url: 'https://gazabridge.netlify.app' },
  };

  return (
    <div className="pt-24">
      <SEO
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        image={post.ogImage}
        type="article"
        jsonLd={jsonLd}
      />
      <article className="relative py-20">
        <div className="absolute inset-0" style={{ backgroundColor: colors.primaryLight }} />
        <div className="relative max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-semibold mb-8 transition-colors"
              style={{ color: colors.gold }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('landing.backToBlog')}
            </Link>

            <div className="text-6xl mb-6">{post.image}</div>

            <div className="flex items-center gap-4 text-sm mb-6" style={{ color: colors.muted }}>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span>{t('landing.by', { author: post.author })}</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-8" style={{ color: colors.headingDark }}>
              {post.title}
            </h1>

            <div className="prose prose-lg max-w-none">
              <PostBody content={post.content} />
            </div>

            {post.sources && (
              <section className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-xl font-bold mb-4" style={{ color: colors.headingDark }}>Sources</h2>
                <ol className="list-decimal ps-6 space-y-2" style={{ color: colors.body }}>
                  {post.sources.map((src, i) => (
                    <li key={i} id={`source-${i + 1}`}>
                      <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline break-words" style={{ color: colors.gold }}>
                        {src.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <div className="mt-16 p-8 rounded-2xl border text-center" style={{ backgroundColor: colors.goldLight, borderColor: colors.gold }}>
              <h3 className="text-xl font-bold mb-4" style={{ color: colors.headingDark }}>Want to get involved?</h3>
              <p className="mb-6" style={{ color: colors.body }}>Join our community of volunteers and learners making a difference.</p>
              <Link
                to="/#"
                className="inline-block px-8 py-4 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
                style={{ background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldHover})` }}
              >
                Get Started Free
              </Link>
            </div>
          </motion.div>
        </div>
      </article>
    </div>
  );
}
