import { posts } from '../../../data/posts';

export default async function BlogDetail({ params }) {
  // Await params untuk Next.js 15+
  const { slug } = await params;
  
  const post = posts.find((p) => p.slug === slug);
  
  if (!post) {
    return <div className="text-center text-red-500 mt-10">Artikel tidak ditemukan!</div>;
  }
  
  return (
    <article className="max-w-2xl mx-auto mt-8">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      
      <div className="flex items-center gap-4 text-gray-500 mb-6 text-sm border-b pb-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">Author:</span>
          <span>{post.author}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">Date:</span>
          <span>{new Date(post.date).toLocaleDateString('id-ID', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>
      
      <div className="text-lg leading-relaxed prose prose-lg">
        <p>{post.content}</p>
      </div>
      
      <br />
      <a href="/blog" className="text-blue-600 hover:underline">
        ← Kembali ke Daftar Blog
      </a>
    </article>
  );
}