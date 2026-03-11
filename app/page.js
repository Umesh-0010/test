"use client";

import React from 'react';
import Link from 'next/link';
import { useEffect, useState } from 'react';



function Page() {
  const [posts, setPosts] = useState([]);

    useEffect(() => {
    fetch('/api/getallpost')   
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="h-screen w-5/6  overflow-scroll noscroller  mx-auto flex items-start justify-start gap-5 flex-wrap bg-blue-600 px-10 py-5">
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="h-56 w-80 rounded-3xl p-5 shrink-0 bg-white text-black">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="mt-2">{post.description}</p>
            <Link href={`/${post.id}`} className='p-4 cursor-pointer text-blue-600 hover:underline'>
              read more...
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

export default Page;