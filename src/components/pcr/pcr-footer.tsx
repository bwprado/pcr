'use client'

import Image from 'next/image'
import { usePcrFrameTheme } from '@/components/pcr/pcr-frame-theme'
import { PCR_LOGO_SRC, PCR_LOGO_WHITE_SRC } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function PcrFooter() {
  const { isPrimary } = usePcrFrameTheme()

  return (
    <footer
      className={cn(
        'relative z-10 border-t py-12',
        isPrimary
          ? 'border-white/15 bg-pcr-frame-primary-bg'
          : 'border-pcr-frame-border bg-white'
      )}
    >
      <div className="mx-auto max-w-(--pcr-page-max-width) px-(--pcr-gutter)">
        <div className="mb-12 flex flex-col items-start justify-between gap-12 md:flex-row">
          <div className="flex flex-col gap-6">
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
            <p
              className={cn(
                'max-w-sm text-sm',
                isPrimary ? 'text-white/70' : 'text-pcr-on-surface-variant'
              )}
            >
              Empowering professionals with automated compliance tracking and
              credential management through technical precision.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <h4
                className={cn(
                  'border-b pb-2 font-mono text-sm font-medium uppercase tracking-widest',
                  isPrimary
                    ? 'border-white/15 text-white'
                    : 'border-pcr-frame-border'
                )}
              >
                Legal
              </h4>
              <nav
                className={cn(
                  'flex flex-col gap-3 text-sm',
                  isPrimary ? 'text-white/70' : 'text-pcr-on-surface-variant'
                )}
              >
                <a
                  href="#"
                  className={isPrimary ? 'hover:text-white' : 'hover:text-primary'}
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className={isPrimary ? 'hover:text-white' : 'hover:text-primary'}
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className={isPrimary ? 'hover:text-white' : 'hover:text-primary'}
                >
                  Cookie Policy
                </a>
              </nav>
            </div>
            <div className="flex flex-col gap-4">
              <h4
                className={cn(
                  'border-b pb-2 font-mono text-sm font-medium uppercase tracking-widest',
                  isPrimary
                    ? 'border-white/15 text-white'
                    : 'border-pcr-frame-border'
                )}
              >
                Resources
              </h4>
              <nav
                className={cn(
                  'flex flex-col gap-3 text-sm',
                  isPrimary ? 'text-white/70' : 'text-pcr-on-surface-variant'
                )}
              >
                <a
                  href="#"
                  className={isPrimary ? 'hover:text-white' : 'hover:text-primary'}
                >
                  Compliance Standards
                </a>
                <a
                  href="#"
                  className={isPrimary ? 'hover:text-white' : 'hover:text-primary'}
                >
                  Support Center
                </a>
                <a
                  href="#"
                  className={isPrimary ? 'hover:text-white' : 'hover:text-primary'}
                >
                  API Documentation
                </a>
              </nav>
            </div>
          </div>
        </div>
        <div
          className={cn(
            'border-t pt-12',
            isPrimary ? 'border-white/15' : 'border-pcr-frame-border'
          )}
        >
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="max-w-2xl">
              <p
                className={cn(
                  'mb-3 text-base italic',
                  isPrimary ? 'text-white/80' : 'text-pcr-on-surface-variant'
                )}
              >
                &ldquo;As each has received a gift, use it to serve one another,
                as good stewards of God&apos;s varied grace.&rdquo;
              </p>
              <span
                className={cn(
                  'font-mono text-xs uppercase tracking-widest',
                  isPrimary ? 'text-white' : 'text-primary'
                )}
              >
                1 Peter 4:10
              </span>
            </div>
            <p
              className={cn(
                'font-mono text-xs',
                isPrimary ? 'text-white/50' : 'text-pcr-on-surface-variant/70'
              )}
            >
              © 2024 Professional Certification Reminder. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
