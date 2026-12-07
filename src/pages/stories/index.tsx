

import React from 'react'
import Base from "../base"
import MutengaStories from '../../components/stories/MutengaStories'
import { BlogPost } from 'src/types/general'
import { fetchApi } from 'src/lib/api'


type StoriesProp = {
  posts: BlogPost[]
}


export default function Stories(props: StoriesProp) {
  const { posts } = props

  return (
    <Base className="Stories">
        <MutengaStories posts={posts} />
    </Base>
  )
}


export async function getStaticProps() {
  const res = await fetchApi<{ data: BlogPost[] }>('/posts')

  return {
    props: {
      posts: res?.data ?? []
    },
    // Re-check the API periodically, so stories appear once it is reachable
    revalidate: 60
  }
}
