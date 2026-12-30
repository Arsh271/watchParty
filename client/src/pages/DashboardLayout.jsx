import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuthContext } from '../context/AuthContext.jsx'
import { logoutUser } from '../services/authService.js'

const MENU_ITEMS = [
  {
    label: 'Overview',
    to: '/dashboard/overview',
    icon: (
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
    ),
  },
  {
    label: 'My Hosted Rooms',
    to: '/dashboard',
    end: true,
    icon: (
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
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M3 10h18" />
        <path d="M8 6l2 4" />
        <path d="M14 6l2 4" />
      </svg>
    ),
  },
]

const ACCOUNT_ITEMS = [
  {
    label: 'Profile',
    to: '/dashboard/profile',
    icon: (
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
    ),
  },
  {
    label: 'Settings',
    to: '/dashboard/settings',
    icon: (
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
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
]

function SidebarNavItem({ item, onNavigate }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-[15px] leading-[20px] no-underline transition-colors ${isActive
          ? 'bg-[#efefef] text-black font-semibold'
          : 'text-[#5e5e5e] font-medium hover:bg-[#f5f5f5] hover:text-black'
        }`
      }
    >
      <span className="shrink-0">{item.icon}</span>
      <span className="truncate">{item.label}</span>
    </NavLink>
  )
}

export function DashboardLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const { user, setAccessToken, setUser } = useAuthContext()
  const navigate = useNavigate()

  const closeMobileSidebar = () => setIsMobileSidebarOpen(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    setLogoutError('')

    try {
      await logoutUser()
      localStorage.removeItem('user')
      setAccessToken(null)
      setUser(null)
      navigate('/', { replace: true })
    } catch (error) {
      setLogoutError(
        error.response?.data?.message || 'Unable to log out. Please try again.'
      )
    } finally {
      setIsLoggingOut(false)
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between px-2 pt-1">
          <Link
            to="/"
            onClick={closeMobileSidebar}
            className="inline-flex items-center gap-2.5 text-black no-underline"
            aria-label="WatchParty home"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-black text-white shrink-0"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <polygon points="4,3 4,13 13,8" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display [font-feature-settings:'ss01'_1] text-[20px] font-bold leading-[28px]">
              WatchParty
            </span>
          </Link>

          <button
            type="button"
            onClick={closeMobileSidebar}
            aria-label="Close navigation menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#efefef] text-black border-0 cursor-pointer hover:bg-[#e2e2e2]"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav aria-label="Dashboard navigation" className="flex flex-col gap-5">
          <section className="flex flex-col gap-1.5">
            <h2 className="m-0 px-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5e5e5e]">
              Menu
            </h2>
            <div className="flex flex-col gap-1">
              {MENU_ITEMS.map((item) => (
                <SidebarNavItem
                  key={item.to}
                  item={item}
                  onNavigate={closeMobileSidebar}
                />
              ))}
            </div>
          </section>

          <div className="border-t border-[#efefef]" />

          <section className="flex flex-col gap-1.5">
            <h2 className="m-0 px-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5e5e5e]">
              Account
            </h2>
            <div className="flex flex-col gap-1">
              {ACCOUNT_ITEMS.map((item) => (
                <SidebarNavItem
                  key={item.to}
                  item={item}
                  onNavigate={closeMobileSidebar}
                />
              ))}
            </div>
          </section>
        </nav>
      </div>

      <div className="pt-4 border-t border-[#efefef] flex flex-col gap-3">
        {user && (
          <div className="flex items-center gap-3 px-2">
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black text-white text-[14px] font-semibold shrink-0"
            >
              {user.name?.trim().charAt(0).toUpperCase() || 'U'}
            </span>
            <div className="min-w-0">
              <p className="m-0 text-[14px] font-semibold leading-[18px] text-black truncate">
                {user.name || 'User'}
              </p>
              {user.email && (
                <p className="m-0 text-[12px] font-normal leading-[16px] text-[#5e5e5e] truncate">
                  {user.email}
                </p>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="group inline-flex w-full items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-[999px] border border-[#e2e2e2] bg-white text-[14px] font-semibold leading-[20px] text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)] cursor-pointer transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoggingOut ? (
            <svg
              aria-hidden="true"
              className="animate-spin"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="9" className="opacity-25" />
              <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-0.5"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          )}
          <span>{isLoggingOut ? 'Logging out…' : 'Log out'}</span>
        </button>

        {logoutError && (
          <p role="alert" className="m-0 px-1 text-center text-[13px] leading-[18px] text-red-700">
            {logoutError}
          </p>
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white text-black">
      <aside className="hidden md:block w-[264px] shrink-0 border-r border-[#efefef] bg-white md:sticky md:top-0 md:h-screen">
        {sidebarContent}
      </aside>

      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between gap-3 px-4 min-h-[64px] bg-white border-b border-[#efefef]">
        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMobileSidebarOpen}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#efefef] text-black border-0 cursor-pointer hover:bg-[#e2e2e2]"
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
        </button>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-black no-underline"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-7 h-7 rounded-[7px] bg-black text-white shrink-0"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <polygon points="4,3 4,13 13,8" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display [font-feature-settings:'ss01'_1] text-[18px] font-bold leading-[24px]">
            WatchParty
          </span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          aria-label={isLoggingOut ? 'Logging out' : 'Log out'}
          title="Log out"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#e2e2e2] bg-white text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)] cursor-pointer transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg
            aria-hidden="true"
            width="17"
            height="17"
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
        </button>
      </header>

      {isMobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={closeMobileSidebar}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[min(82dvw,280px)] h-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.18)]">
            {sidebarContent}
          </aside>
        </div>
      )}

      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <div className="w-full max-w-[960px] mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
