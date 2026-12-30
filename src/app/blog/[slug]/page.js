'use client'

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function BlogPost() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [content, setContent] = useState('');

  // Process the markdown content to fix common formatting issues
  const preprocessContent = (rawContent) => {
    if (!rawContent) return '';
    
    // Fix lists with dashes that don't have proper spacing
    let processed = rawContent.replace(/- ([A-Za-z])/g, '- $1');
    
    // Ensure there are proper line breaks before and after headings
    processed = processed.replace(/([^\n])#{1,6} /g, '$1\n\n# ');
    
    // Add proper line breaks around lists
    processed = processed.replace(/\n([*-]) /g, '\n\n$1 ');
    
    // Fix bullet points missing spacing
    processed = processed.replace(/([^\n])- /g, '$1\n- ');
    
    // Ensure dash lists are properly formatted as bullet points
    processed = processed.replace(/^- /gm, '* ');
    processed = processed.replace(/\n- /g, '\n* ');
    
    return processed;
  };

  useEffect(() => {
    async function fetchPost() {
      if (!params.slug) return;
      
      try {
        setIsLoading(true);
        const response = await fetch(`/api/blog/post/${params.slug}`);

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Post not found');
          }
          const errorData = await response.json();
          throw new Error(`Error: ${response.status} - ${errorData.error || 'Unknown error'}`);
        }

        const data = await response.json();
        setPost(data.post);
        setRelatedPosts(data.relatedPosts || []);
        
        // Extract content from the body field
        if (data.post.body) {
          if (typeof data.post.body === 'string') {
            // If body is a plain string, use it directly
            setContent(preprocessContent(data.post.body));
          } else if (Array.isArray(data.post.body)) {
            // If body is an array (Portable Text format), try to extract text
            let extractedContent = '';
            data.post.body.forEach(block => {
              if (block._type === 'block' && block.children) {
                block.children.forEach(child => {
                  if (child.text) {
                    extractedContent += child.text + ' ';
                  }
                });
                extractedContent += '\n\n';
              }
            });
            setContent(preprocessContent(extractedContent || JSON.stringify(data.post.body)));
          } else {
            // If it's another format, stringify it
            setContent(preprocessContent(JSON.stringify(data.post.body)));
          }
        }
        
      } catch (error) {
        console.error('Error fetching blog post:', error);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (params.slug) {
      fetchPost();
    }
  }, [params.slug]);

  // Function to format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Function to handle share
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: 'Check out this blog post',
        url: window.location.href,
      })
      .catch((error) => console.log('Error sharing', error));
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href)
        .then(() => alert('Link copied to clipboard!'))
        .catch((err) => console.error('Could not copy text: ', err));
    }
  };

  if (isLoading) {
    return <p className="shell py-26">Loading post…</p>;
  }

  if (error || !post) {
    return (
      <div className="shell py-16 lg:py-26">
        <h1 className="display section-title">{error ? 'This post did not load' : 'Post not found'}</h1>
        {error && <p role="alert" className="mt-6 text-lg">{error}</p>}
        <p className="mt-10">
          <Link href="/blog" className="button">All posts</Link>
        </p>
      </div>
    );
  }

  return (
    <article className="shell py-10 lg:py-16">
      <Link href="/blog" className="link">All posts</Link>
      <h1 className="display mt-10 max-w-[20ch] text-[clamp(2rem,5.5vw,5rem)] !leading-none">{post.title}</h1>

      <div className="mt-10 grid gap-10 border-t border-rule pt-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-3">
          <p className="label">
            {formatDate(post.date)}
            <br />
            {post.category || 'General'}
            <br />
            {post.readTime}
          </p>
          {post.author && (
            <div className="mt-6 flex items-start gap-4">
              {post.author.image && (
                <Image
                  src={urlFor(post.author.image).url()}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 object-cover"
                />
              )}
              <div>
                <p className="font-medium">{post.author.name}</p>
                {typeof post.author.bio === 'string' && <p className="text-ink/75">{post.author.bio}</p>}
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0 lg:col-span-9">
          {post.mainImage && (
            <div className="relative mb-10 aspect-[16/9]">
              <Image
                src={urlFor(post.mainImage).url()}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover"
                priority
              />
            </div>
          )}
          {content ? (
            <div className="post-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
          ) : (
            <p>This post has no content yet.</p>
          )}
          <button type="button" onClick={handleShare} className="button mt-10">
            Share this post
          </button>
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section className="mt-16 border-t border-rule pt-6">
          <h2 className="text-2xl font-medium tracking-tight">Related posts</h2>
          <ul className="mt-6">
            {relatedPosts.map((related) => (
              <li key={related._id} className="border-t border-rule">
                <Link
                  href={`/blog/${related.slug.current}`}
                  className="group grid gap-x-6 py-4 sm:grid-cols-[2fr_1fr]"
                >
                  <span className="font-medium">
                    <span className="link-reveal pb-0.5">{related.title}</span>
                  </span>
                  <span className="label text-ink/75">
                    {formatDate(related.date)}, {related.readTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
