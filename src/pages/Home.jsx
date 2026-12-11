import { Button } from 'AcadRoute/src/components/button'

function Home() {
  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-extrabold text-blue-700">
        Welcome to AcadRoute
      </h1>

      <p className="mt-4 text-lg text-slate-600">
        Your course prerequisite planner.
      </p>

      <Button className="mt-6">
        Get Started
      </Button>
    </div>
  )
}

export default Home