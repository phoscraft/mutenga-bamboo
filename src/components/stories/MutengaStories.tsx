import React from 'react'
import { StoryCard } from './storyCard'
import { BlogPost } from 'src/types/general'
import { storageEndpoint } from 'src/global'
import { PageHeader, Section } from '../ui'


export default function MutengaStories({ posts }: { posts?: BlogPost[] }) {
  return (
    <>
      <PageHeader eyebrow="News" title="Stories">
        Read our stories
      </PageHeader>
      <Section className="pt-12 lg:pt-16">
        {posts && posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <StoryCard
                key={post.id}
                id={post.id}
                slug={post.slug}
                image={storageEndpoint + '/' + post.image}
                title={post.title}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No stories yet. Check back soon.</p>
        )}
      </Section>
    </>
  )
}
