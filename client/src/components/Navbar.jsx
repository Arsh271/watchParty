import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useAuthContext } from '../context/AuthContext.jsx'
import { logoutUser } from '../services/authService.js'
import LandingDialogs from './LandingDialogs.jsx'

const NAV_ITEMS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Sync features', href: '#features' },
  { label: 'Host controls', href: '#host-controls' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [authMode, setAuthMode] = useState(null)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const profileMenuRef = useRef(null)
  const {
    user,
    setUser,
    accessToken,
    setAccessToken,
    isAuthLoading,
    setAuthError,
  } = useAuthContext()

  useEffect(() => {
    if (!isProfileMenuOpen) return

    const handlePointerDown = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsProfileMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isProfileMenuOpen])

  const handleAuthSuccess = (authenticatedUser) => {
    const profile = {
      name: authenticatedUser.name,
      email: authenticatedUser.email,
      id: authenticatedUser.id,
    }

    setAuthError('')
    setAccessToken(authenticatedUser.accessToken)
    setUser(profile)
    setAuthMode(null)
  }

  const handleLogout = async () => {
    setIsLoggingOut(true)
    setLogoutError('')

    try {
      await logoutUser()
      localStorage.removeItem('user')
      setAccessToken(null)
      setUser(null)
      setIsProfileMenuOpen(false)
    } catch (error) {
      setLogoutError(
        error.response?.data?.message || 'Unable to log out. Please try again.'
      )
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#efefef]">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 flex items-center justify-between gap-4 min-h-[68px]">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-black no-underline shrink-0"
            aria-label="WatchParty home"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-black text-white"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <polygon points="4,3 4,13 13,8" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display [font-feature-settings:'ss01'_1] text-[20px] font-bold leading-[28px]">
              WatchParty
            </span>
          </a>

          <nav className="flex items-center gap-3 shrink-0" aria-label="Primary">
            <button
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
              className="min-[900px]:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-[#efefef] text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2]"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
              <span>Menu</span>
            </button>

            <ul
              id="site-menu"
              popover="auto"
              className="list-none m-0 fixed inset-auto top-[4.5rem] right-4 w-[min(86dvw,22rem)] max-w-[calc(100dvw-2rem)] h-fit max-h-[calc(100dvh-5.5rem)] p-4 rounded-[16px] border border-[#e2e2e2] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.16)] overflow-auto open:flex open:flex-col open:gap-1.5 min-[900px]:static min-[900px]:flex min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-1 min-[900px]:w-auto min-[900px]:max-w-none min-[900px]:h-auto min-[900px]:max-h-none min-[900px]:overflow-visible min-[900px]:p-0 min-[900px]:border-0 min-[900px]:rounded-none min-[900px]:bg-transparent min-[900px]:shadow-none min-[900px]:backdrop:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[16px] font-medium leading-[20px] inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-[999px] text-black no-underline hover:bg-[#efefef] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            {isAuthLoading ? (
              <span className="w-10 h-10" aria-label="Checking sign-in status" />
            ) : accessToken && user ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  aria-label={`Profile for ${user.name || 'user'}`}
                  aria-haspopup="menu"
                  aria-expanded={isProfileMenuOpen}
                  title={user.name || 'User profile'}
                  onClick={() => {
                    setLogoutError('')
                    setIsProfileMenuOpen((isOpen) => !isOpen)
                  }}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black text-white text-[16px] font-semibold border-0 cursor-pointer transition-colors hover:bg-[#282828]"
                >
                  {user.name?.trim().charAt(0).toUpperCase() || 'U'}
                </button>
                {isProfileMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Account menu"
                    className="absolute right-0 top-full mt-2 w-[240px] rounded-[16px] border border-[#e2e2e2] bg-white p-2 shadow-[0_4px_16px_rgba(0,0,0,0.16)]"
                  >
                    <div className="flex items-center gap-3 px-2.5 py-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#efefef] text-black text-[15px] font-semibold shrink-0"
                      >
                        {user.name?.trim().charAt(0).toUpperCase() || 'U'}
                      </span>
                      <div className="min-w-0">
                        <p className="m-0 text-[15px] font-semibold leading-[20px] text-black truncate">
                          {user.name || 'User'}
                        </p>
                        <p className="m-0 text-[13px] font-normal leading-[18px] text-[#5e5e5e]">
                          Account
                        </p>
                      </div>
                    </div>

                    <div className="my-1 border-t border-[#efefef]" />

                    <div className="flex flex-col gap-0.5 py-0.5">
                      <Link
                        to="/dashboard"
                        role="menuitem"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="inline-flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] font-medium leading-[20px] text-black no-underline transition-colors hover:bg-[#efefef]"
                      >
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="3" width="7" height="7" rx="1.5" />
                          <rect x="14" y="3" width="7" height="7" rx="1.5" />
                          <rect x="3" y="14" width="7" height="7" rx="1.5" />
                          <rect x="14" y="14" width="7" height="7" rx="1.5" />
                        </svg>
                        <span>Dashboard</span>
                      </Link>

                      <Link
                        to="/dashboard/profile"
                        role="menuitem"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="inline-flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] font-medium leading-[20px] text-black no-underline transition-colors hover:bg-[#efefef]"
                      >
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="8" r="4" />
                          <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
                        </svg>
                        <span>Profile</span>
                      </Link>
                    </div>

                    <div className="my-1 border-t border-[#efefef]" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="inline-flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left text-[15px] font-medium leading-[20px] text-red-600 bg-transparent border-0 cursor-pointer transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <svg
                        aria-hidden="true"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      <span>{isLoggingOut ? 'Logging out…' : 'Log out'}</span>
                    </button>

                    {logoutError && (
                      <p role="alert" className="m-0 px-3 py-2 text-[13px] leading-[18px] text-red-700">
                        {logoutError}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* {authError && (
                <span role="alert" className="text-[12px] leading-[16px] text-red-700">
                  {authError}
                </span>
              )} */}
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-white text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#efefef] active:bg-[#e2e2e2]"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('signup')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#282828] active:bg-[#4b4b4b]"
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      {authMode && (
        <LandingDialogs
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onModeChange={setAuthMode}
          onSuccess={handleAuthSuccess}
        />
      )}
    </>
  )
}
