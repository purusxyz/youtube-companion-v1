import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center">
      <button
        onClick={login}
        className="border px-6 py-3 hover:bg-white hover:text-black transition"
      >
        Sign in with Google
      </button>
    </div>
  )
}
