import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  Alert,
  AuthLayout,
  Button,
  Form,
  IconButton,
  Input,
  TextLink,
} from '../../../design-system'
import { APP_NAME } from '../../../app/appInfo.mjs'
import { MIN_PASSWORD_LENGTH, isSignedIn, signIn } from '../../../app/auth.mjs'
import { PATHS } from '../../../app/navigation.mjs'
import { usePageTitle } from '../../../app/usePageTitle'

const Login = () => {
  usePageTitle('Sign in')
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  if (isSignedIn()) return <Navigate to={PATHS.dashboard} replace />

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const { errors: found } = signIn(email, password)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      requestAnimationFrame(() => form.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    navigate(PATHS.dashboard, { replace: true })
  }

  return (
    <AuthLayout
      appName={APP_NAME}
      title="Sign in"
      description="Sign in to manage users and see how the product is doing."
      footer={
        <>
          Need an account? <TextLink to={PATHS.register}>Create an account</TextLink>
        </>
      }
    >
      <Form onSubmit={handleSubmit}>
        {errors.form ? (
          <Alert variant="danger" title="You could not be signed in">
            <p>{errors.form}</p>
          </Alert>
        ) : null}
        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
        />
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          required
          hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          suffix={
            <IconButton
              label="Show password"
              icon={showPassword ? 'eye-off' : 'eye'}
              aria-pressed={showPassword}
              className="ds-input-group__button"
              onClick={() => setShowPassword((current) => !current)}
            />
          }
        />
        <Button type="submit" size="lg" block>
          Sign in
        </Button>
      </Form>
      <Alert variant="info" title="Demo sign-in">
        <p>
          This build has no server. Any valid email address and a password of {MIN_PASSWORD_LENGTH}{' '}
          or more characters signs you in.
        </p>
      </Alert>
    </AuthLayout>
  )
}

export default Login
