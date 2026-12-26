import { useEffect, useRef, useState } from 'react'
import { loginUser, registerUser, verifyOtp } from '../services/authService.js'

export default function LandingDialogs({ mode, onClose, onModeChange, onSuccess }) {
  const dialogRef = useRef(null)
  const isSigningUp = mode === 'signup'
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [step, setStep] = useState('credentials')
  const [pendingEmail, setPendingEmail] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (!dialog.open) dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('')
    setIsSubmitting(true)

    const credentials = Object.fromEntries(
      new FormData(e.currentTarget).entries()
    )

    try {

      if(isSigningUp){
        await registerUser(credentials)
        setPendingEmail(credentials.email)
        setStep('otp')
        return;
      }

      const response =  await loginUser(credentials)
      const user = response.data?.data?.user

      if (!user?.accessToken) {
        setErrorMessage(
          response.data?.error ||
          response.data?.message ||
          'Unable to authenticate. Please try again.'
        )
        return
      }

      onSuccess(user)
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleOtpSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    const {otp} = Object.fromEntries(
      new FormData(e.currentTarget).entries()
    )

    try {

      const response = await verifyOtp({otp, email: pendingEmail})

      const user = response.data.data.user

      if(!user?.accessToken){
        setErrorMessage(response.data?.message || 'Email verification failed. Please try again.')
        return;
      }

      onSuccess(user)
    } catch (err) {

      setErrorMessage(err.response?.data?.message || 'Invalid or Expired OTP. Please try again.')
      
    }finally{
      setIsSubmitting(false)
    }

  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="auth-dialog-title"
      className="m-auto w-[min(92dvw,440px)] border-0 rounded-[16px] p-6 bg-white text-black shadow-[0_4px_16px_rgba(0,0,0,0.16)] backdrop:bg-black/55"
      onClose={() => {
        if (!dialogRef.current?.open) onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h1
            id="auth-dialog-title"
            className="font-display [font-feature-settings:'ss01'_1] text-[24px] font-bold leading-[32px] text-black m-0"
          >
            {step === 'otp' 
            ? 'Verify your email' 
            : isSigningUp ? 'Sign up for WatchParty' : 'Log in to WatchParty'}
          </h1>
          <p className="text-[14px] font-normal leading-[20px] text-[#5e5e5e] m-0 mt-1">
            { step === 'otp'
              ? `We've sent a verification code to ${pendingEmail}`
              : isSigningUp
                ? 'Create an account to host and join watch rooms.'
                : 'Host rooms and manage your watch sessions.'}
          </p>
        </div>
        <button
          type="button"
          aria-label="Close dialog"
          onClick={() => dialogRef.current.close()}
          className="w-10 h-10 rounded-full bg-[#efefef] text-black border-0 cursor-pointer inline-flex items-center justify-center shrink-0 hover:bg-[#e2e2e2]"
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {
        step === 'otp' ? (
          <form
    onSubmit={handleOtpSubmit}
    className="flex flex-col gap-4"
  >
    <div className="flex flex-col gap-1.5">
      <label htmlFor="auth-otp">
        Enter verification code
      </label>

      <input
        id="auth-otp"
        name="otp"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        pattern="[0-9]{6}"
        placeholder="Enter 6-digit OTP"
        required
        className="w-full bg-[#efefef] rounded-[8px] px-3.5 py-3 text-black outline-none"
      />
    </div>

    <button
      type="submit"
      disabled={isSubmitting}
      className="inline-flex items-center justify-center min-h-[44px] rounded-full bg-black text-white w-full"
    >
      {isSubmitting ? 'Verifying...' : 'Verify OTP'}
    </button>

    {errorMessage && (
      <p role="alert" className="text-red-700 text-sm">
        {errorMessage}
      </p>
    )}

    <button
      type="button"
      onClick={() => {
        setStep('credentials')
        setErrorMessage('')
        setPendingEmail('')
      }}
      className="text-sm underline"
    >
      Go back
    </button>
  </form>
        ) :(
          <form 
      className="flex flex-col gap-4"
      onSubmit={handleSubmit}
      >
        {isSigningUp && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-username" className="text-[14px] font-medium leading-[16px] text-black">
              Username
            </label>
            <div className="flex items-center gap-3 bg-[#efefef] rounded-[8px] px-3.5 py-1.5 min-h-[52px] border-2 border-transparent transition-colors focus-within:bg-white focus-within:border-black">
              <input
                id="auth-username"
                name="username"
                required
                type="text"
                autoComplete="username"
                placeholder="Choose a username"
                className="w-full bg-transparent border-0 outline-none text-[max(1rem,1em)] leading-6 text-black placeholder:text-[#5e5e5e]"
              />
            </div>
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="auth-email" className="text-[14px] font-medium leading-[16px] text-black">
            Email
          </label>
          <div className="flex items-center gap-3 bg-[#efefef] rounded-[8px] px-3.5 py-1.5 min-h-[52px] border-2 border-transparent transition-colors focus-within:bg-white focus-within:border-black">
            <input
              id="auth-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@example.com"
              className="w-full bg-transparent border-0 outline-none text-[max(1rem,1em)] leading-6 text-black placeholder:text-[#5e5e5e]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="auth-password" className="text-[14px] font-medium leading-[16px] text-black">
            Password
          </label>
          <div className="flex items-center gap-3 bg-[#efefef] rounded-[8px] px-3.5 py-1.5 min-h-[52px] border-2 border-transparent transition-colors focus-within:bg-white focus-within:border-black">
            <input
              id="auth-password"
              name="password"
              type="password"
              required
              autoComplete={isSigningUp ? 'new-password' : 'current-password'}
              placeholder={isSigningUp ? 'At least 8 characters' : 'Your password'}
              minLength={isSigningUp ? 8: undefined}
              className="w-full bg-transparent border-0 outline-none text-[max(1rem,1em)] leading-6 text-black placeholder:text-[#5e5e5e]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#282828] active:bg-[#4b4b4b] w-full mt-1"
        >
          {isSubmitting ? 'Please wait…' : isSigningUp ? 'Sign up' : 'Log in'}
        </button>

        {errorMessage && (
          <p role="alert" className="m-0 text-[14px] leading-[20px] text-red-700">
            {errorMessage}
          </p>
        )}

        <div className="pt-2 border-t border-[#efefef] flex items-center justify-between gap-2">
          <span className="text-[14px] font-normal leading-[20px] text-[#5e5e5e]">
            {isSigningUp ? 'Already have an account?' : 'New to WatchParty?'}
          </span>
          <button
            type="button"
            onClick={() => {
              setErrorMessage('')
              onModeChange(isSigningUp ? 'login' : 'signup')
              setStep('credentials')
              setPendingEmail('')
            }}
            className="text-[14px] font-medium leading-[16px] text-black underline bg-transparent border-0 cursor-pointer p-1"
          >
            {isSigningUp ? 'Log in' : 'Sign up'}
          </button>
        </div>
      </form>
        )
      }
      
    </dialog>
  )
}
