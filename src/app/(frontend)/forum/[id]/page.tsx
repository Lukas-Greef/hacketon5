import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate } from '@/lib/format'
import { getCurrentUser, getPayloadClient } from '@/lib/payload'
import { ReplyForm, ReportButton } from '../ForumForms'

export const dynamic = 'force-dynamic'

export default async function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const payload = await getPayloadClient()
  const user = await getCurrentUser()
  const topic = await payload.findByID({ collection: 'forum-topics', id }).catch(() => null)
  if (!topic) notFound()

  const posts = await payload.find({
    collection: 'forum-posts',
    where: { topic: { equals: topic.id }, hidden: { not_equals: true } },
    sort: 'createdAt',
    limit: 200,
  })

  return (
    <>
      <p className="breadcrumb">
        <Link href="/forum">Muziekforum</Link> / {topic.title}
      </p>
      <h1>{topic.title}</h1>
      <ol className="posts">
        {posts.docs.map((post) => (
          <li key={post.id} className="post">
            <div className="post__meta">
              <strong>{post.authorName ?? 'Onbekend'}</strong>
              <span className="muted small">{formatDate(post.createdAt)}</span>
            </div>
            <p className="post__content">{post.content}</p>
            {user && <ReportButton postId={post.id} />}
          </li>
        ))}
      </ol>
      {user ? (
        <ReplyForm topicId={topic.id} />
      ) : (
        <p className="notice">
          <Link href={`/account/inloggen?next=/forum/${topic.id}`}>Log in</Link> om te reageren.
        </p>
      )}
    </>
  )
}
