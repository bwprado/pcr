'use client'

import { useMemo, useState } from 'react'
import type { Certificate, CertificateCategory } from '@/lib/certificates'
import { initialCertificates } from '@/lib/mock/certificates'
import { CategorySection } from '@/components/pcr/category-section'
import { CategoryTabs } from '@/components/pcr/category-tabs'
import { CertificateCard } from '@/components/pcr/certificate-card'
import { CertificateEditDialog } from '@/components/pcr/certificate-edit-dialog'
import { CertificatesToolbar } from '@/components/pcr/certificates-toolbar'
import { DashedFrame } from '@/components/pcr/dashed-frame'
import { HeroSection } from '@/components/pcr/hero-section'
import { PcrFooter } from '@/components/pcr/pcr-footer'
import { PcrFrameThemeProvider } from '@/components/pcr/pcr-frame-theme'
import { PcrHeader } from '@/components/pcr/pcr-header'
import { UploadCertificateDialog } from '@/components/pcr/upload-certificate-dialog'

export function CertificatesView() {
  const [certificates, setCertificates] =
    useState<Certificate[]>(initialCertificates)
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>('core')
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null)
  const [editOpen, setEditOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [uploadFormKey, setUploadFormKey] = useState(0)

  const openUploadDialog = () => {
    setUploadFormKey((current) => current + 1)
    setUploadOpen(true)
  }

  const filteredCertificates = useMemo(
    () =>
      certificates.filter(
        (certificate) => certificate.category === activeCategory
      ),
    [certificates, activeCategory]
  )

  const handleEditSave = (updated: Certificate) => {
    setCertificates((current) =>
      current.map((certificate) =>
        certificate.id === updated.id ? updated : certificate
      )
    )
    setSelectedCertificate(null)
  }

  const handleUpload = (certificate: Certificate) => {
    setCertificates((current) => [...current, certificate])
  }

  return (
    <>
      <DashedFrame />
      <PcrFrameThemeProvider>
        <PcrHeader />
        <main className="pb-12 pt-8">
          <div className="relative z-10 mx-auto max-w-(--pcr-page-max-width) px-(--pcr-gutter)">
            <HeroSection />
            <CertificatesToolbar onUploadClick={openUploadDialog} />
            <CategoryTabs active={activeCategory} onChange={setActiveCategory} />
            <CategorySection
              category={activeCategory}
              count={filteredCertificates.length}
              onAddClick={openUploadDialog}
            >
              {filteredCertificates.map((certificate) => (
                <CertificateCard
                  key={certificate.id}
                  certificate={certificate}
                  onClick={() => {
                    setSelectedCertificate(certificate)
                    setEditOpen(true)
                  }}
                />
              ))}
            </CategorySection>
          </div>
        </main>
        <PcrFooter />
      </PcrFrameThemeProvider>
      <CertificateEditDialog
        certificate={selectedCertificate}
        open={editOpen}
        onOpenChange={(open) => {
          setEditOpen(open)
          if (!open) setSelectedCertificate(null)
        }}
        onSave={handleEditSave}
      />
      <UploadCertificateDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        category={activeCategory}
        onUpload={handleUpload}
        formKey={uploadFormKey}
      />
    </>
  )
}
