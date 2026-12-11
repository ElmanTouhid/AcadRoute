
import { useState, useEffect } from 'react'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'

import { auth, db } from '@/firebase'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Textarea } from '@/components/textarea'

function Notes() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const user = auth.currentUser

    if (!user) {
      setLoading(false)
      return
    }

    const notesQuery = query(
      collection(db, 'notes'),
      where('userId', '==', user.uid)
    )

    const unsubscribe = onSnapshot(
      notesQuery,
      (snapshot) => {
        const userNotes = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }))

        userNotes.sort(
          (a, b) =>
            (b.createdAt?.toMillis() || 0) -
            (a.createdAt?.toMillis() || 0)
        )

        setNotes(userNotes)
        setLoading(false)
        setError('')
      },
      (error) => {
        console.error(error)
        setError('Unable to load notes. Please try again.')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim() || !content.trim()) return

    const user = auth.currentUser

    if (!user) {
      setError('Please sign in to manage your notes.')
      return
    }

    try {
      setSaving(true)
      setError('')

      if (editingId !== null) {
        await updateDoc(doc(db, 'notes', editingId), {
          title: title.trim(),
          content: content.trim(),
        })

        setEditingId(null)
      } else {
        await addDoc(collection(db, 'notes'), {
          title: title.trim(),
          content: content.trim(),
          userId: user.uid,
          createdAt: serverTimestamp(),
        })
      }

      setTitle('')
      setContent('')
    } catch (error) {
      console.error(error)
      setError('Unable to save your note. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function handleEdit(note) {
    setTitle(note.title)
    setContent(note.content)
    setEditingId(note.id)
    setError('')
  }

  async function handleDelete(id) {
    try {
      setError('')
      await deleteDoc(doc(db, 'notes', id))

      if (editingId === id) {
        handleCancel()
      }
    } catch (error) {
      console.error(error)
      setError('Unable to delete this note. Please try again.')
    }
  }

  function handleCancel() {
    setEditingId(null)
    setTitle('')
    setContent('')
  }

  return (
    <main className="min-h-[calc(100vh-70px)] bg-slate-50 px-6 py-10 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">

        <section>
          <p className="text-sm font-semibold text-blue-600">
            YOUR PERSONAL WORKSPACE
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            My Notes
          </h1>

          <p className="mt-3 text-slate-600">
            Write down your ideas, organize your studies, and keep everything together.
          </p>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            {editingId !== null ? 'Edit Note' : 'Create a New Note'}
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="noteTitle" className="mb-2 block text-sm font-semibold text-slate-700">
                Note Title
              </label>

              <Input
                id="noteTitle"
                type="text"
                placeholder="Enter your note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="noteContent" className="mb-2 block text-sm font-semibold text-slate-700">
                Note Content
              </label>

              <Textarea
                id="noteContent"
                rows={5}
                placeholder="Write your thoughts here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button type="submit" size="lg" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editingId !== null
                    ? 'Update Note'
                    : 'Add Note'}
              </Button>

              {editingId !== null && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              Your Saved Notes
            </h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              {notes.length} Notes
            </span>
          </div>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {loading ? (
            <p className="mt-6 text-center text-slate-500">
              Loading your notes...
            </p>
          ) : notes.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <div className="text-4xl">📝</div>

              <h3 className="mt-4 text-lg font-bold text-slate-800">
                No notes yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Create your first note using the form above.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {notes.map((note) => (
                <article
                  key={note.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="break-words text-lg font-bold text-slate-900">
                    {note.title}
                  </h3>

                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                    {note.content}
                  </p>

                  <div className="mt-6 flex gap-3 border-t border-slate-100 pt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(note)}
                    >
                      Edit
                    </Button>

                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(note.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  )
}

export default Notes
