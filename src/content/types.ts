export type ProjectStatus = 'Live' | 'In Progress' | 'Demo'

export type SkillLevel = 'Core' | 'Working With'

export type ServiceTier = 'Primary' | 'Supporting'

export interface SocialLinks {
  github: string
  linkedin: string
  whatsapp: string
}

export interface CredentialItem {
  title: string
  issuer: string
  year: string
  kind?: string
  gradeLabel?: string
  gradeValue?: string
  verificationUrl?: string
}

export interface Profile {
  fullName: string
  monogram: string
  availabilityLabel: string
  location: string
  headline: string
  subtitle: string
  bio: string
  email: string
  domain: string
  cvUrl: string
  portraitUrl: string
  portraitAlt: string
  privacyRetentionPeriod: string
  links: SocialLinks
  education: CredentialItem[]
  certifications: CredentialItem[]
}

export interface Project {
  slug: string
  title: string
  summary: string
  role: string
  status: ProjectStatus
  tags: string[]
  isRepoPrivate: boolean
  githubUrl: string
  liveUrl: string
  previewImage: string
  previewImages?: string[]
  previewAlt: string
  problem: string
  architecture: string
  decisionsAndTradeoffs: string
  outcome: string
  improvements: string
}

export interface ServiceItem {
  id: string
  tier: ServiceTier
  title: string
  description: string
  deliverables: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ProcessStep {
  step: string
  title: string
  description: string
}

export interface SkillItem {
  name: string
  level: SkillLevel
  proofNote: string
}

export interface SkillCategory {
  category: string
  items: SkillItem[]
}
