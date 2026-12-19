import type { ComponentType } from "react"

import { PortfolioPostCover } from "@/features/covers/iso-covers"
import { FolderArtCover } from "@/features/folder-art/folder-art-gallery"

import { AgenticDesignSystemCover } from "./agentic-design-system-cover"
import { DesignSystemBibleCover } from "./design-system-bible-cover"
import { DesignSystemOverhaulCover } from "./design-system-overhaul-cover"
import { FiboCover } from "./fibo-cover"
import { HomeListingOnboardingCover } from "./home-listing-onboarding-cover"
import { ModernCareHomesCover } from "./modern-care-homes-cover"
import { RabbitRunCover } from "./rabbit-run-cover"
import { RealWeddingSubmissionsCardCover } from "./real-wedding-submissions-cover"
import { StorybookKitCover } from "./storybook-kit-cover"
import { VoiceMemoCover } from "./voice-memo-cover"

/**
 * Live covers that stand in for a doc's cover image on its card, keyed by
 * slug. The image still serves as the doc's social preview.
 */
export const DOC_COVERS: Record<string, ComponentType<{ loop?: boolean }>> = {
  "agentic-design-system": AgenticDesignSystemCover,
  "design-system-bible": DesignSystemBibleCover,
  "design-system-overhaul": DesignSystemOverhaulCover,
  fibo: FiboCover,
  "folder-art": FolderArtCover,
  "home-listing-onboarding": HomeListingOnboardingCover,
  "modern-care-homes": ModernCareHomesCover,
  "portfolio-website": PortfolioPostCover,
  "rabbit-run": RabbitRunCover,
  "real-wedding-submissions": RealWeddingSubmissionsCardCover,
  "storybook-kit": StorybookKitCover,
  "voice-memo": VoiceMemoCover,
}
