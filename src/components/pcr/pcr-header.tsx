'use client'

import Image from 'next/image'
import { BellIcon, SettingsIcon } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'
import { usePcrFrameTheme } from '@/components/pcr/pcr-frame-theme'
import {
  PCR_AVATAR_URL,
  PCR_LOGO_SRC,
  PCR_LOGO_WHITE_SRC,
} from '@/lib/constants'
import { cn } from '@/lib/utils'

const navItems = ['Home', 'Members Area', 'About', 'Contact']

export function PcrHeader() {
  const { isPrimary, setVariant } = usePcrFrameTheme()

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b shadow-sm',
        isPrimary
          ? 'border-white/15 bg-pcr-frame-primary-bg'
          : 'border-pcr-frame-border bg-white'
      )}
    >
      <div className="mx-auto flex h-16 max-w-(--pcr-page-max-width) items-center justify-between px-(--pcr-gutter)">
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-start">
            <Image
              src={isPrimary ? PCR_LOGO_WHITE_SRC : PCR_LOGO_SRC}
              alt="PCR Logo"
              width={100}
              height={100}
              className="h-6 w-auto object-contain"
            />
            <div className="flex flex-col text-start">
              <span
                className={cn(
                  'font-mono text-[10px] uppercase tracking-wider',
                  isPrimary ? 'text-white/70' : 'text-pcr-on-surface-variant'
                )}
              >
                Professional Certification Reminder
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className={cn(
                  'font-mono text-sm font-medium uppercase tracking-wide transition-colors',
                  item === 'Home'
                    ? isPrimary
                      ? 'border-b-2 border-white pb-1 text-white'
                      : 'border-b-2 border-primary pb-1 text-primary'
                    : isPrimary
                      ? 'text-white/80 hover:text-white'
                      : 'text-pcr-on-surface-variant hover:text-primary'
                )}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div
          className={cn(
            'flex items-center gap-4',
            isPrimary ? 'text-white' : 'text-pcr-on-surface-variant'
          )}
        >
          <button
            type="button"
            aria-label="Notifications"
            className={cn(
              'cursor-pointer rounded-full p-2 transition-all',
              isPrimary ? 'hover:bg-white/10' : 'hover:bg-muted'
            )}
          >
            <BellIcon className="size-5" />
          </button>
          <Popover>
            <PopoverTrigger
              aria-label="Settings"
              className={cn(
                'cursor-pointer rounded-full p-2 transition-all',
                isPrimary ? 'hover:bg-white/10' : 'hover:bg-muted'
              )}
            >
              <SettingsIcon className="size-5" />
            </PopoverTrigger>
            <PopoverContent align="end" className="w-72">
              <PopoverHeader>
                <PopoverTitle>Design Preview</PopoverTitle>
                <PopoverDescription>
                  Preview header and footer on brand color
                </PopoverDescription>
              </PopoverHeader>
              <div className="flex items-center justify-between gap-4 px-1 py-2">
                <label
                  htmlFor="primary-frame-theme"
                  className="text-sm font-medium"
                >
                  Preview primary theme
                </label>
                <Switch
                  id="primary-frame-theme"
                  checked={isPrimary}
                  onCheckedChange={(checked) =>
                    setVariant(checked ? 'primary' : 'default')
                  }
                />
              </div>
            </PopoverContent>
          </Popover>
          <div
            className={cn(
              'h-8 w-8 overflow-hidden rounded-full border',
              isPrimary ? 'border-white/30' : 'border-pcr-outline-variant'
            )}
          >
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
