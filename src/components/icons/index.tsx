import {
  Bold, Italic, Underline, Strikethrough, Code, Quote, List, ListOrdered,
  CheckSquare, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  AlignLeft, AlignCenter, AlignRight, AlignJustify, Link, Image, Video,
  Table, Minus, Undo2, Redo2, Maximize2, Minimize2, Palette, Highlighter,
  Type, Pilcrow, MoreHorizontal, Copy, Trash2, ExternalLink,
  PaintBucket, Search, Replace, Printer, Eye, FileCode, Grid3X3, ChevronDown,
  Sun, Moon, Loader2, X, Check, Plus, Settings, Columns2, Columns3,
  Subscript, Superscript, WrapText, Paintbrush, IndentIncrease, IndentDecrease,
  LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export const icons = {
  Bold,
  Italic,
  Underline,
  Strike: Strikethrough,
  Code,
  Blockquote: Quote,
  BulletList: List,
  OrderedList: ListOrdered,
  TaskList: CheckSquare,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link,
  Image,
  Video,
  Table,
  HorizontalRule: Minus,
  Undo: Undo2,
  Redo: Redo2,
  Fullscreen: Maximize2,
  FullscreenExit: Minimize2,
  Color: Palette,
  Highlight: Highlighter,
  FontSize: Type,
  Paragraph: Pilcrow,
  Indent: IndentIncrease,
  Outdent: IndentDecrease,
  MoreMark: MoreHorizontal,
  Copy,
  Delete: Trash2,
  ExternalLink,
  Clear: PaintBucket,
  Search,
  Replace,
  Printer,
  Preview: Eye,
  SourceCode: FileCode,
  SpecialCharacter: Grid3X3,
  ChevronDown,
  Sun,
  Moon,
  LoaderCircle: Loader2,
  X,
  Check,
  Plus,
  Settings,
  Columns: Columns2,
  ThreeColumns: Columns3,
  Subscript,
  Superscript,
  LineHeight: WrapText,
  PaintBucket: Paintbrush,
  Type,
} as const

export type IconName = keyof typeof icons

interface IconProps {
  name: IconName
  className?: string
  size?: number
}

export function Icon({ name, className, size = 16 }: IconProps) {
  const IconComponent = icons[name] as LucideIcon
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`)
    return null
  }
  return <IconComponent className={cn('shrink-0', className)} size={size} />
}


