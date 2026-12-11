
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/button'

function Home() {
  const navigate = useNavigate()

  return (
    <main className="min-h-[calc(100vh-70px)] bg-slate-50 px-6 py-16 sm:px-10 lg:px-20">
      <section className="mx-auto grid max-w-6xl items-center gap-12 py-10 lg:grid-cols-2 lg:py-20">

        <div>
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Your academic workspace
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Everything you need,
            <span className="text-blue-600"> in one place.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Welcome to AcadRoute — a simple and secure campus workspace.
            Access your personal dashboard, organize your study notes,
            and keep your academic work together.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => navigate('/register')}
            >
              Get Started
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Designed for students with verified academic email addresses.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Your workspace
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Stay organized.
              </h2>
            </div>

            <div className="rounded-xl bg-blue-100 p-3 text-2xl">
              📚
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-blue-600">
                PERSONAL DASHBOARD
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Your academic space
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                A private place to access your workspace.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-blue-600">
                PERSONAL NOTES
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Keep your ideas organized
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Create, update, and manage your study notes.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
              <span className="text-xl">🔒</span>
              <p className="text-sm font-medium text-blue-800">
                Secure access for verified academic accounts.
              </p>
            </div>
          </div>
        </div>

      </section>
    </main>
  )
}

export default Home
