import type { ReactNode } from "react"
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LoaderCircleIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

const CARD = "bg-card text-foreground inset-ring-2 inset-ring-border"
const INK = "bg-foreground text-background"
const SOFT = "bg-muted text-foreground"
const INFO = "bg-info-subtle text-info"
const SUCCESS = "bg-success-subtle text-success"
const WARNING = "bg-warning-subtle text-warning"
const BRAND = "bg-brand text-[#131313] dark:text-foreground"

/** One thing in the pile: how it looks and how wide it is on the stage. */
export type Piece = {
  width: number
  className: string
  content: ReactNode
}

export const PIECE_HEIGHT = 74

/**
 * The pile on the Design System Bible's cover: components the book covers,
 * drawn as themselves, and words from its other parts. The recording moves
 * them by index and was made at these widths, so after adding, reordering or
 * resizing one, run `node scripts/record-bible-pile.mjs`.
 */
export const PIECES: Piece[] = [
  { width: 152, className: INK, content: "Button" },
  {
    width: 128,
    className: "rounded-full bg-foreground",
    content: (
      <span className="absolute right-2 size-[58px] rounded-full bg-cover-plate" />
    ),
  },
  {
    width: 250,
    className: CARD,
    content: (
      <>
        <span className="grid size-9 place-items-center rounded-[9px] bg-foreground text-background">
          <CheckIcon />
        </span>
        Checkbox
      </>
    ),
  },
  {
    width: 186,
    className: CARD,
    content: (
      <>
        <span className="size-9 rounded-full border-[11px] border-foreground" />
        Radio
      </>
    ),
  },
  {
    width: 270,
    className: cn(CARD, "rounded-full"),
    content: (
      <span className="relative h-2.5 w-[222px] rounded-full bg-border">
        <span className="absolute inset-y-0 left-0 w-3/5 rounded-full bg-foreground" />
        <span className="absolute top-1/2 left-3/5 size-[38px] -translate-1/2 rounded-full border-4 border-foreground bg-cover-plate" />
      </span>
    ),
  },
  {
    width: 286,
    className: cn(CARD, "gap-1"),
    content: (
      <>
        <span className="rounded-[10px] bg-foreground px-5 py-3 text-background">
          Design
        </span>
        <span className="px-5 text-muted-foreground">Code</span>
      </>
    ),
  },
  {
    width: 248,
    className: INK,
    content: (
      <>
        Search
        <span className="rounded-[9px] bg-background/20 px-2.5 py-2 text-[27px]">
          ⌘K
        </span>
      </>
    ),
  },
  { width: 74, className: cn(BRAND, "rounded-full"), content: "TB" },
  {
    width: 184,
    className: SUCCESS,
    content: (
      <>
        <CheckIcon />
        Stable
      </>
    ),
  },
  {
    width: 272,
    className: WARNING,
    content: (
      <>
        <TriangleAlertIcon />
        Deprecated
      </>
    ),
  },
  {
    width: 148,
    className: "bg-destructive text-white dark:text-background",
    content: "Delete",
  },
  { width: 120, className: cn(INFO, "rounded-full"), content: "Beta" },
  {
    width: 278,
    className: CARD,
    content: (
      <>
        <SearchIcon />
        <span className="text-muted-foreground">Find a token</span>
      </>
    ),
  },
  {
    width: 160,
    className: CARD,
    content: (
      <>
        <MinusIcon />3<PlusIcon />
      </>
    ),
  },
  {
    width: 212,
    className: CARD,
    content: (
      <>
        <ChevronLeftIcon />
        <span>
          1 <span className="text-muted-foreground">2 3</span>
        </span>
        <ChevronRightIcon />
      </>
    ),
  },
  {
    width: 190,
    className: CARD,
    content: (
      <>
        Select
        <ChevronDownIcon />
      </>
    ),
  },
  {
    width: 308,
    className: SOFT,
    content: (
      <>
        <span className="size-7 rounded-lg bg-brand" />
        action.primary
      </>
    ),
  },
  { width: 166, className: SOFT, content: "space.4" },
  { width: 160, className: cn(INK, "rounded-full"), content: "Tokens" },
  { width: 126, className: CARD, content: "Slots" },
  { width: 168, className: SOFT, content: "RFC 012" },
  { width: 142, className: INFO, content: "v2.0.0" },
  {
    width: 176,
    className: cn(SUCCESS, "rounded-full"),
    content: "AA 4.5:1",
  },
  { width: 174, className: CARD, content: "Variants" },
  {
    width: 148,
    className: cn(SOFT, "rounded-full"),
    content: (
      <>
        Tag
        <XIcon />
      </>
    ),
  },
  { width: 162, className: BRAND, content: "Publish" },
  {
    width: 222,
    className: INK,
    content: (
      <>
        <LoaderCircleIcon />
        Loading
      </>
    ),
  },
  { width: 146, className: CARD, content: "Dialog" },
  { width: 164, className: SOFT, content: "llms.txt" },
  { width: 228, className: CARD, content: "Governance" },
  { width: 164, className: INK, content: "Tooltip" },
  { width: 112, className: INFO, content: "Link" },
  { width: 138, className: CARD, content: "Props" },
]

/** A piece as drawn on the stage, before anything moves it. */
export const PIECE_CLASS =
  "absolute top-0 left-0 flex h-[74px] items-center justify-center gap-3.5 rounded-2xl whitespace-nowrap [&_svg]:size-[30px] [&_svg]:shrink-0"
