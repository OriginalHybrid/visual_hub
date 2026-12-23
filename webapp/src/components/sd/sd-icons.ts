/**
 * Identity glyphs for System Design mode, ported from the reference
 * `lib/identity.ts` (systems + concept families) and `lib/icons.ts` (component
 * kinds). Lucide icons are tree-shaken into the lazy SD chunk.
 */
import { createElement, type ReactNode } from "react";
import {
  Archive,
  AtSign,
  Bell,
  Box,
  Braces,
  Brain,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  Camera,
  Car,
  CarFront,
  ChartCandlestick,
  ChartLine,
  Clapperboard,
  ClipboardList,
  Columns3,
  CreditCard,
  Database,
  DoorOpen,
  FolderSync,
  Gauge,
  GitBranch,
  Globe,
  Handshake,
  House,
  IdCard,
  KeyRound,
  Layers,
  Link2,
  ListOrdered,
  Lock,
  Luggage,
  Map as MapIcon,
  MapPinned,
  Maximize2,
  MemoryStick,
  MessageCircle,
  MessageCircleQuestion,
  MonitorPlay,
  Network,
  Plane,
  Radio,
  RadioTower,
  Search,
  Server,
  Settings2,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Signpost,
  Smartphone,
  Sparkles,
  Split,
  Stethoscope,
  TextCursorInput,
  Ticket,
  Trophy,
  Truck,
  Tv,
  Bug,
  UtensilsCrossed,
  Video,
  Wallet,
  Warehouse,
  Waves,
  Waypoints,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ConceptFamily } from "../../lib/sd-constants";

/** Brand-neutral glyph per system, shown in a category-tinted tile. */
export const systemIcons: Record<string, LucideIcon> = {
  youtube: MonitorPlay,
  netflix: Tv,
  instagram: Camera,
  twitter: AtSign,
  whatsapp: MessageCircle,
  uber: Car,
  amazon: ShoppingCart,
  payments: CreditCard,
  "url-shortener": Link2,
  "rate-limiter": Gauge,
  typeahead: TextCursorInput,
  "web-crawler": Bug,
  pastebin: ClipboardList,
  dropbox: FolderSync,
  "google-maps": MapPinned,
  "websocket-scale": Radio,
  webrtc: Video,
  bookmyshow: Ticket,
  makemytrip: Luggage,
  airline: Plane,
  airbnb: House,
  nobroker: Building2,
  "meeting-scheduler": CalendarClock,
  "car-rental": CarFront,
  zomato: UtensilsCrossed,
  "urban-company": Wrench,
  porter: Truck,
  "driver-fleet": IdCard,
  practo: Stethoscope,
  astrotalk: Sparkles,
  quora: MessageCircleQuestion,
  linkedin: BriefcaseBusiness,
  bnpl: Wallet,
  "stock-brokerage": ChartCandlestick,
  "live-sports": Trophy,
  redis: MemoryStick,
};

export const familyIcons: Record<ConceptFamily, LucideIcon> = {
  data: Database,
  scale: Maximize2,
  messaging: Waypoints,
  reliability: ShieldCheck,
  security: Lock,
};

export const kindIcons: Record<string, LucideIcon> = {
  "web-client": Globe,
  "mobile-client": Smartphone,
  dns: Signpost,
  cdn: Network,
  waf: ShieldCheck,
  "load-balancer": Split,
  "api-gateway": DoorOpen,
  service: Server,
  serverless: Zap,
  "realtime-gateway": RadioTower,
  "media-transcoder": Clapperboard,
  "object-storage": Archive,
  "relational-db": Database,
  "nosql-db": Braces,
  "wide-column-db": Columns3,
  cache: MemoryStick,
  search: Search,
  "graph-db": Share2,
  "time-series-db": ChartLine,
  "vector-db": Sparkles,
  "message-queue": ListOrdered,
  "event-stream": Waves,
  "stream-processor": Workflow,
  workflow: GitBranch,
  notifications: Bell,
  "data-warehouse": Warehouse,
  "batch-processing": Layers,
  "ml-platform": Brain,
  maps: MapIcon,
  identity: KeyRound,
  secrets: Lock,
  coordination: Settings2,
  observability: Gauge,
  payments: CreditCard,
  "partner-api": Handshake,
  "webrtc-media": Video,
};

export function getKindIcon(kindId: string): LucideIcon {
  return kindIcons[kindId] ?? Box;
}

export function getSystemIcon(slug: string): LucideIcon {
  return systemIcons[slug] ?? Box;
}

interface GlyphProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function KindGlyph({ kindId, size = 16, className, strokeWidth }: GlyphProps & { kindId: string }) {
  return createElement(getKindIcon(kindId), {
    size,
    className,
    strokeWidth,
    "aria-hidden": true,
  }) as ReactNode;
}

export function SystemGlyph({ slug, size = 18, className, strokeWidth }: GlyphProps & { slug: string }) {
  return createElement(getSystemIcon(slug), {
    size,
    className,
    strokeWidth,
    "aria-hidden": true,
  }) as ReactNode;
}

export function FamilyGlyph({
  family,
  size = 18,
  className,
  strokeWidth,
}: GlyphProps & { family: ConceptFamily }) {
  return createElement(familyIcons[family] ?? Box, {
    size,
    className,
    strokeWidth,
    "aria-hidden": true,
  }) as ReactNode;
}
