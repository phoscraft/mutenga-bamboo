import Link from "next/link"
import React from "react"
import { StoryPostBy } from "./storyPostBy"
import { BlogPost } from "src/types/general"

import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { storageEndpoint } from "src/global"
import { formatPostDate } from "src/utils/general"
import { Container } from "../ui"


export function StoryDetail({post}: { post: BlogPost}){

  if (!post) return (<></>)

  return (
    <article className="pb-24">
      <div className="border-b border-green-100 bg-gradient-to-b from-green-50 to-white">
        <Container className="max-w-3xl py-12 sm:py-16">
          <Link href="/stories" className="text-sm font-semibold text-green-700 hover:text-green-800">
            ← All stories
          </Link>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">{post.title}</h1>
          <p className="mt-6 text-sm text-gray-500">
            By <span className="font-medium text-gray-700">Mutenga Bamboo</span> on{' '}
            <time dateTime={post.updated_at}>{formatPostDate(post.updated_at)}</time>
          </p>
        </Container>
      </div>

      <Container className="max-w-4xl">
        <img
          src={`${storageEndpoint}/${post.image}`}
          alt={post.title}
          className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover shadow-xl shadow-green-900/10"
        />
      </Container>

      <Container className="max-w-3xl">
        <div className="story-content prose prose-lg prose-green mt-12 max-w-none">
          <ReactMarkdown remarkPlugins={[gfm]}>
            {post.content}
          </ReactMarkdown>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8">
          <StoryPostBy date={formatPostDate(post.updated_at)} />
        </div>
      </Container>
    </article>
  )
}
