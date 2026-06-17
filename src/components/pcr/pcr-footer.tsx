import Image from 'next/image'
import { PCR_LOGO_SRC } from '@/lib/constants'

export function PcrFooter() {
  return (
    <footer className="relative z-10 border-t border-pcr-frame-border bg-white py-12">
      <div className="mx-auto max-w-(--pcr-page-max-width) px-(--pcr-gutter)">
        <div className="mb-12 flex flex-col items-start justify-between gap-12 md:flex-row">
          <div className="flex flex-col gap-6">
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
            <p className="max-w-sm text-sm text-pcr-on-surface-variant">
              Empowering professionals with automated compliance tracking and
              credential management through technical precision.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <h4 className="border-b border-pcr-frame-border pb-2 font-mono text-sm font-medium uppercase tracking-widest">
                Legal
              </h4>
              <nav className="flex flex-col gap-3 text-sm text-pcr-on-surface-variant">
                <a href="#" className="hover:text-primary">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-primary">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-primary">
                  Cookie Policy
                </a>
              </nav>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="border-b border-pcr-frame-border pb-2 font-mono text-sm font-medium uppercase tracking-widest">
                Resources
              </h4>
              <nav className="flex flex-col gap-3 text-sm text-pcr-on-surface-variant">
                <a href="#" className="hover:text-primary">
                  Compliance Standards
                </a>
                <a href="#" className="hover:text-primary">
                  Support Center
                </a>
                <a href="#" className="hover:text-primary">
                  API Documentation
                </a>
              </nav>
            </div>
          </div>
        </div>
        <div className="border-t border-pcr-frame-border pt-12">
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="max-w-2xl">
              <p className="mb-3 text-base italic text-pcr-on-surface-variant">
                &ldquo;As each has received a gift, use it to serve one another,
                as good stewards of God&apos;s varied grace.&rdquo;
              </p>
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                1 Peter 4:10
              </span>
            </div>
            <p className="font-mono text-xs text-pcr-on-surface-variant/70">
              © 2024 Professional Certification Reminder. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
