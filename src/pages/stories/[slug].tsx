


import React from 'react'
import { BlogPost } from 'src/types/general'
import Base from '../base'
import { StoryDetail } from '@/components/stories/storyDetail'
import { fetchApi } from 'src/lib/api'

export default function Story({post}: { post: BlogPost}) {
  return (
    <Base>

        <StoryDetail post={post}/>
    
    </Base>
  )
}

export async function getStaticPaths() {
  // Pre-render the posts the API knows about; any other slug is rendered on first request
  const res = await fetchApi<{ data: BlogPost[] }>('/posts')
  const paths = (res?.data ?? []).map((post) => ({
    params: { slug: post.slug },
  }))

  return { paths, fallback: 'blocking' }
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const res = await fetchApi<{ data: BlogPost }>(`/posts/${params.slug}`)

  if (!res?.data) {
    return { notFound: true, revalidate: 60 }
  }

  return {
    props: {
      post: res.data
    },
    revalidate: 60
  }
}
