
import { Link } from 'react-router-dom'
import { Button } from '@/components/button'

function Dashboard() {
  return (
    <main className="min-h-[calc(100vh-70px)] bg-slate-50 px-6 py-10 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">

        {/* Welcome Section */}
        <section className="rounded-3xl bg-[#101a33] px-7 py-10 text-white sm:px-10">
          <p className="text-sm font-semibold text-blue-300">
            STUDENT WORKSPACE
          </p>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Welcome to your Dashboard
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            Your academic workspace starts here. Keep your study materials
            organized and manage your personal notes in one place.
          </p>

          <Button
            className="mt-6"
            size="lg"
            onClick={() => window.location.href = '/notes'}
          >
            Open My Notes
          </Button>
        </section>

        {/* Overview Cards */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Your Workspace
          </h2>

          <p className="mt-2 text-slate-500">
            Everything you need to manage your academic work.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📝
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Personal Notes
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Create, edit and organize your study notes.
              </p>

              <Link
                to="/notes"
                className="mt-5 inline-block text-sm font-semibold text-blue-600 hover:underline"
              >
                Manage Notes →
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl">
                🔒
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Secure Workspace
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your personal academic space is designed for verified student accounts.
              </p>

              <span className="mt-5 inline-block text-sm font-semibold text-green-600">
                Account Security
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">
                🎓
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Academic Hub
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Keep your academic information and study activities organized.
              </p>

              <span className="mt-5 inline-block text-sm font-semibold text-purple-600">
                Stay Organized
              </span>
            </div>

          </div>
        </section>

        {/* Quick Access */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Quick Access
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Continue working on your academic notes.
          </p>

          <Link to="/notes">
            <Button className="mt-5">
              Go to Notes
            </Button>
          </Link>
        </section>

      </div>
    </main>
  )
}

export default Dashboard
