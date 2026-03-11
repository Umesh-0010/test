"use client"
import { use } from 'react';

import posts from '../../../data/posts'; 

function PostPage({ params }) {
  const { id } = use(params);

 
  const post = posts.find((p) => String(p.id) === String(id));

 
  if (!post) {
    return (
      <div className="p-10 text-white bg-red-500">
        Post not found for ID: {id}
      </div>
    );
  }

  return (
    <div className="w-full mx-auto p-10 bg-blue-600">
      <div className='h-90 w-90% p-10 bg-amber-50 text-black rounded-2xl'>
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <h1 className="text-xl font-bold text-gray-700 mb-4">{post.description}</h1>
        <p className="text-gray-900 whitespace-pre-line">{post.content}</p>
      </div>
    </div>
  );
}

export default PostPage;