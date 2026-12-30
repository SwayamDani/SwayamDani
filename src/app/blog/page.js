'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Extract unique categories from posts
  const categories = posts.length > 0 
    ? ['all', ...new Set(posts.map(post => post.category).filter(Boolean))] 
    : ['all'];

  useEffect(() => {
    async function fetchPosts() {
      try {
        setIsLoading(true);
        const response = await fetch('/api/blog/post');
        
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }
        
        const data = await response.json();
        setPosts(data.posts || []);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // Strip markdown syntax from plain-text excerpts
  const stripMarkdown = (text) => {
    if (!text) return '';
    return text
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/`(.*?)`/g, '$1')
      .trim();
  };

  // Function to format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  // Filter posts based on search term and category
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (post.excerpt && post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="shell py-10 lg:py-16">
      <h1 className="display text-[clamp(3rem,10vw,9rem)]">Blog</h1>

      <div className="mt-10 grid gap-6 sm:grid-cols-[2fr_1fr] lg:mt-16">
        <label className="font-medium">
          Search
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="field font-normal"
          />
        </label>
        <label className="font-medium">
          Category
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="field font-normal"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === 'all' ? 'All categories' : category}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-10 border-t border-rule" aria-busy={isLoading}>
        {isLoading ? (
          <p className="py-10">Loading posts…</p>
        ) : error ? (
          <p role="alert" className="py-10">Posts did not load. {error}</p>
        ) : filteredPosts.length === 0 ? (
          <p className="py-10">
            {searchTerm || selectedCategory !== 'all'
              ? 'No posts match. Try another search or category.'
              : 'No posts yet.'}
          </p>
        ) : (
          filteredPosts.map((post) => (
            <article key={post._id} className="grid gap-x-6 gap-y-4 border-b border-rule py-6 md:grid-cols-12">
              <p className="label text-ink/75 md:col-span-2">
                {formatDate(post.date)}
                <br />
                {post.category || 'General'}
                <br />
                {post.readTime}
              </p>
              <div className="md:col-span-7">
                <h2 className="text-2xl font-medium leading-tight tracking-tight">
                  <Link href={`/blog/${post.slug.current}`} className="link-reveal hover:text-accent">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[62ch] text-ink/80">{stripMarkdown(post.excerpt)}</p>
              </div>
              {post.mainImage && (
                <div className="relative aspect-[3/2] md:col-span-3">
                  <Image
                    src={urlFor(post.mainImage).url()}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
