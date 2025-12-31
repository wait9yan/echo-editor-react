export const DEFAULT_LANG_VALUE = 'zhHans' as const

export const EDITOR_UPDATE_THROTTLE_WAIT_TIME = 200 as const

export const EDITOR_UPDATE_WATCH_THROTTLE_WAIT_TIME = EDITOR_UPDATE_THROTTLE_WAIT_TIME - 80

export const IMAGE_MIN_SIZE = 20 as const
export const IMAGE_MAX_SIZE = 100000 as const
export const IMAGE_THROTTLE_WAIT_TIME = 16 as const

export const TABLE_INIT_GRID_SIZE = 10 as const
export const TABLE_MAX_GRID_SIZE = 10 as const
export const TABLE_DEFAULT_SELECTED_GRID_SIZE = 2 as const

export const DEFAULT_COLOR = '#262626'

export const COLORS_LIST = [
  '#000000', '#262626', '#595959', '#8C8C8C', '#BFBFBF',
  '#D9D9D9', '#E9E9E9', '#F5F5F5', '#FAFAFA', '#FFFFFF',
  '#F5222D', '#FA541C', '#FA8C16', '#FADB14', '#52C41A',
  '#13C2C2', '#1890FF', '#2F54EB', '#722ED1', '#EB2F96',
  '#FFE8E6', '#FFECE0', '#FFEFD1', '#FCFCCA', '#E4F7D2',
  '#D3F5F0', '#D4EEFC', '#DEE8FC', '#EFE1FA', '#FAE1EB',
  '#FFA39E', '#FFBB96', '#FFD591', '#FFFB8F', '#B7EB8F',
  '#87E8DE', '#91D5FF', '#ADC6FF', '#D3ADF7', '#FFADD2',
  '#FF4D4F', '#FF7A45', '#FFA940', '#FFEC3D', '#73D13D',
  '#36CFC9', '#40A9FF', '#597EF7', '#9254DE', '#F759AB',
  '#CF1322', '#D4380D', '#D46B08', '#D4B106', '#389E0D',
  '#08979C', '#096DD9', '#1D39C4', '#531DAB', '#C41D7F',
  '#820014', '#871400', '#873800', '#614700', '#135200',
  '#00474F', '#003A8C', '#061178', '#22075E', '#780650',
] as const

export const DEFAULT_FONT_SIZE_LIST = [
  '10px', '11px', '12px', '14px', '16px', '18px', '20px',
  '22px', '24px', '26px', '28px', '36px', '48px', '72px',
] as const

export const DEFAULT_FONT_SIZE_VALUE = 'default' as const

export enum VIDEO_SIZE {
  'size-small' = 480,
  'size-medium' = 640,
  'size-large' = '100%',
}

export const LINE_HEIGHT_100 = 1.7
export const DEFAULT_LINE_HEIGHT = '1'

export const NODE_TYPE_MENU: Record<string, string[]> = {
  text: [
    'AI', 'divider', 'text-bubble', 'divider', 'bold', 'italic',
    'underline', 'strike', 'code', 'link', 'divider', 'color',
    'highlight', 'textAlign', 'divider', 'comment',
  ],
  video: ['video-size-small', 'video-size-medium', 'video-size-large', 'divider', 'remove'],
}

const DEFAULT_FONT_FAMILY_NAMES = [
  'Arial', 'Arial Black', 'Georgia', 'Impact', 'Tahoma',
  'Times New Roman', 'Verdana', 'Courier New', 'Lucida Console',
  'Monaco', 'monospace',
]

export const DEFAULT_FONT_FAMILY_MAP = DEFAULT_FONT_FAMILY_NAMES.reduce(
  (obj: Record<string, string>, type: string) => {
    obj[type] = type
    return obj
  },
  {}
)

export type Theme = 'zinc' | 'slate' | 'stone' | 'gray' | 'neutral' | 'red' | 'rose' | 'orange' | 'green' | 'blue' | 'yellow' | 'violet'

export interface ThemeOption {
  name: Theme
  label: string
  activeColor: { light: string; dark: string }
  cssVars: { light: Record<string, string>; dark: Record<string, string> }
}

export const THEMES: ThemeOption[] = [
  {
    name: 'zinc',
    label: 'Zinc',
    activeColor: { light: '240 5.9% 10%', dark: '240 5.2% 33.9%' },
    cssVars: {
      light: {
        'background': '0 0% 100%',
        'foreground': '240 10% 3.9%',
        'card': '0 0% 100%',
        'card-foreground': '240 10% 3.9%',
        'popover': '0 0% 100%',
        'popover-foreground': '240 10% 3.9%',
        'primary': '240 5.9% 10%',
        'primary-foreground': '0 0% 98%',
        'secondary': '240 4.8% 95.9%',
        'secondary-foreground': '240 5.9% 10%',
        'muted': '240 4.8% 95.9%',
        'muted-foreground': '240 3.8% 46.1%',
        'accent': '240 4.8% 95.9%',
        'accent-foreground': '240 5.9% 10%',
        'destructive': '0 84.2% 60.2%',
        'destructive-foreground': '0 0% 98%',
        'border': '240 5.9% 90%',
        'input': '240 5.9% 90%',
        'ring': '240 5.9% 10%',
      },
      dark: {
        'background': '240 10% 3.9%',
        'foreground': '0 0% 98%',
        'card': '240 10% 3.9%',
        'card-foreground': '0 0% 98%',
        'popover': '240 10% 3.9%',
        'popover-foreground': '0 0% 98%',
        'primary': '0 0% 98%',
        'primary-foreground': '240 5.9% 10%',
        'secondary': '240 3.7% 15.9%',
        'secondary-foreground': '0 0% 98%',
        'muted': '240 3.7% 15.9%',
        'muted-foreground': '240 5% 64.9%',
        'accent': '240 3.7% 15.9%',
        'accent-foreground': '0 0% 98%',
        'destructive': '0 62.8% 30.6%',
        'destructive-foreground': '0 0% 98%',
        'border': '240 3.7% 15.9%',
        'input': '240 3.7% 15.9%',
        'ring': '240 4.9% 83.9%',
      },
    },
  },
  {
    name: 'blue',
    label: 'Blue',
    activeColor: { light: '221.2 83.2% 53.3%', dark: '217.2 91.2% 59.8%' },
    cssVars: {
      light: {
        'background': '0 0% 100%',
        'foreground': '222.2 84% 4.9%',
        'card': '0 0% 100%',
        'card-foreground': '222.2 84% 4.9%',
        'popover': '0 0% 100%',
        'popover-foreground': '222.2 84% 4.9%',
        'primary': '221.2 83.2% 53.3%',
        'primary-foreground': '210 40% 98%',
        'secondary': '210 40% 96.1%',
        'secondary-foreground': '222.2 47.4% 11.2%',
        'muted': '210 40% 96.1%',
        'muted-foreground': '215.4 16.3% 46.9%',
        'accent': '210 40% 96.1%',
        'accent-foreground': '222.2 47.4% 11.2%',
        'destructive': '0 84.2% 60.2%',
        'destructive-foreground': '210 40% 98%',
        'border': '214.3 31.8% 91.4%',
        'input': '214.3 31.8% 91.4%',
        'ring': '221.2 83.2% 53.3%',
      },
      dark: {
        'background': '222.2 84% 4.9%',
        'foreground': '210 40% 98%',
        'card': '222.2 84% 4.9%',
        'card-foreground': '210 40% 98%',
        'popover': '222.2 84% 4.9%',
        'popover-foreground': '210 40% 98%',
        'primary': '217.2 91.2% 59.8%',
        'primary-foreground': '222.2 47.4% 11.2%',
        'secondary': '217.2 32.6% 17.5%',
        'secondary-foreground': '210 40% 98%',
        'muted': '217.2 32.6% 17.5%',
        'muted-foreground': '215 20.2% 65.1%',
        'accent': '217.2 32.6% 17.5%',
        'accent-foreground': '210 40% 98%',
        'destructive': '0 62.8% 30.6%',
        'destructive-foreground': '210 40% 98%',
        'border': '217.2 32.6% 17.5%',
        'input': '217.2 32.6% 17.5%',
        'ring': '224.3 76.3% 48%',
      },
    },
  },
  {
    name: 'green',
    label: 'Green',
    activeColor: { light: '142.1 76.2% 36.3%', dark: '142.1 70.6% 45.3%' },
    cssVars: {
      light: {
        'background': '0 0% 100%',
        'foreground': '240 10% 3.9%',
        'card': '0 0% 100%',
        'card-foreground': '240 10% 3.9%',
        'popover': '0 0% 100%',
        'popover-foreground': '240 10% 3.9%',
        'primary': '142.1 76.2% 36.3%',
        'primary-foreground': '355.7 100% 97.3%',
        'secondary': '240 4.8% 95.9%',
        'secondary-foreground': '240 5.9% 10%',
        'muted': '240 4.8% 95.9%',
        'muted-foreground': '240 3.8% 46.1%',
        'accent': '240 4.8% 95.9%',
        'accent-foreground': '240 5.9% 10%',
        'destructive': '0 84.2% 60.2%',
        'destructive-foreground': '0 0% 98%',
        'border': '240 5.9% 90%',
        'input': '240 5.9% 90%',
        'ring': '142.1 76.2% 36.3%',
      },
      dark: {
        'background': '20 14.3% 4.1%',
        'foreground': '0 0% 95%',
        'popover': '0 0% 9%',
        'popover-foreground': '0 0% 95%',
        'card': '24 9.8% 10%',
        'card-foreground': '0 0% 95%',
        'primary': '142.1 70.6% 45.3%',
        'primary-foreground': '144.9 80.4% 10%',
        'secondary': '240 3.7% 15.9%',
        'secondary-foreground': '0 0% 98%',
        'muted': '0 0% 15%',
        'muted-foreground': '240 5% 64.9%',
        'accent': '12 6.5% 15.1%',
        'accent-foreground': '0 0% 98%',
        'destructive': '0 62.8% 30.6%',
        'destructive-foreground': '0 85.7% 97.3%',
        'border': '240 3.7% 15.9%',
        'input': '240 3.7% 15.9%',
        'ring': '142.4 71.8% 29.2%',
      },
    },
  },
]

export const DEFAULT_THEME: Theme = 'zinc'

export type BorderRadius = 0 | 0.25 | 0.5 | 0.75 | 1

export const BORDER_RADIUS: BorderRadius[] = [0, 0.25, 0.5, 0.75, 1]

export const DEFAULT_BORDER_RADIUS: BorderRadius = 0.5


