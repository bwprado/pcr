import Image from 'next/image'
import { BellIcon, SettingsIcon } from 'lucide-react'
import { PCR_AVATAR_URL, PCR_LOGO_SRC } from '@/lib/constants'

const navItems = ['Home', 'Members Area', 'About', 'Contact']

export function PcrHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-pcr-frame-border bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-(--pcr-page-max-width) items-center justify-between px-(--pcr-gutter)">
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-start">
            <Image
              src={PCR_LOGO_SRC}
              alt="PCR Logo"
              width={100}
              height={100}
              className="h-6 w-auto object-contain"
            />
            <div className="flex flex-col text-start">
              <span className="font-mono text-[10px] uppercase tracking-wider text-pcr-on-surface-variant">
                Professional Certification Reminder
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className={
                  item === 'Home'
                    ? 'border-b-2 border-primary pb-1 font-mono text-sm font-medium uppercase tracking-wide text-primary'
                    : 'font-mono text-sm font-medium uppercase tracking-wide text-pcr-on-surface-variant transition-colors hover:text-primary'
                }
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4 text-pcr-on-surface-variant">
          <button
            type="button"
            aria-label="Notifications"
            className="cursor-pointer rounded-full p-2 transition-all hover:bg-muted"
          >
            <BellIcon className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Settings"
            className="cursor-pointer rounded-full p-2 transition-all hover:bg-muted"
          >
            <SettingsIcon className="size-5" />
          </button>
          <div className="h-8 w-8 overflow-hidden rounded-full border border-pcr-outline-variant">
            <Image
              src={PCR_AVATAR_URL}
              alt="User profile"
              width={32}
              height={32}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
