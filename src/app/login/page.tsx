
import LoginForm from './components/login-form'

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div
        className="flex items-center justify-center border border-black"
        style={{ width: '768px', height: '1408px' }}
      >
        <LoginForm />
      </div>
    </div>
  )
}
