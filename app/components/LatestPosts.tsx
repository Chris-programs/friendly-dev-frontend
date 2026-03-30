import type { Post } from '~/types';
import { Link } from 'react-router';

type LatestPostsProps = {
  posts: Post[];
  limit: number;
};

const LatestPosts = ({ posts, limit }: LatestPostsProps) => {
  // sorting for the latest posts
  const sortedPosts = [...posts].sort((a: Post, b: Post) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // create object "latest" to store how many posts based on the number of "limit"
  const latest = sortedPosts.slice(0, limit);

  return (
    <section className='max-w-6xl mx-auto px-6 py-12'>
      <h2 className='text-2xl font-bold mb-6 text-white'>🆕 Latest Posts</h2>

      {/* display the number of posts by "latest"  */}
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {latest.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className='block p-4 border border-gray-700 rounded-lg bg-gray-800 hover:shadow-md transition'
          >
            <h3 className='text-lg font-semibold text-blue-400 mb-1'>
              {post.title}
            </h3>

            <p className='text-sm text-gray-300'>{post.excerpt}</p>

            <span className='block mt-3 text-xs text-gray-400'>
              {new Date(post.date).toDateString()}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default LatestPosts;
