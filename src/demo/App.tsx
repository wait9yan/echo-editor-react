import { useState, useMemo } from 'react';
import { EchoEditor } from '../components/EchoEditor';
import { ThemeToggle } from '../components/ThemeToggle';
import { useLocaleStore } from '../locales';
import {
	BaseKit,
	History,
	Bold,
	Italic,
	Underline,
	Strike,
	Code,
	CodeBlock,
	Heading,
	Blockquote,
	BulletList,
	OrderedList,
	TaskList,
	Link,
	Image,
	Video,
	Table,
	HorizontalRule,
	TextAlign,
	Clear,
	Fullscreen,
	Color,
	Highlight,
	FontSize,
	FontFamily,
	Indent,
	LineHeight,
	MoreMark,
	FormatPainter,
	Columns,
} from '../extensions';
import { DEMO_CONTENT } from './content';

export default function App() {
	const [content, setContent] = useState(DEMO_CONTENT);
	const [disabled, setDisabled] = useState(false);
	const [hideMenubar, setHideMenubar] = useState(true);
	const [minimal, setMinimal] = useState(false);
	const { setLang } = useLocaleStore();

	const minimalExtensions = useMemo(
		() => [
			BaseKit.configure({
				characterCount: { limit: 50000 },
			}),
			Heading,
			Bold.configure({ spacer: true }),
			Italic,
			Underline,
			HorizontalRule,
			TextAlign.configure({ types: ['heading', 'paragraph'], spacer: true }),
			Image,
			Blockquote.configure({ spacer: true }),
			Code,
			Link,
			Color,
			TaskList.configure({ spacer: true }),
			OrderedList,
			BulletList,
		],
		[],
	);

	const fullExtensions = useMemo(
		() => [
			BaseKit.configure({
				characterCount: { limit: 50000 },
			}),
			History,
			Columns,
			FormatPainter,
			Clear,
			Heading.configure({ spacer: true }),
			FontSize,
			FontFamily,
			Bold,
			Italic,
			Underline,
			Strike,
			MoreMark,
			Color.configure({ spacer: true }),
			Highlight,
			BulletList,
			OrderedList,
			TextAlign.configure({ types: ['heading', 'paragraph'], spacer: true }),
			Indent,
			LineHeight,
			TaskList.configure({ spacer: true }),
			Link,
			Image,
			Video,
			Blockquote,
			CodeBlock,
			HorizontalRule,
			Table.configure({ spacer: true }),
			Fullscreen.configure({ spacer: true }),
		],
		[],
	);

	const extensions = useMemo(() => (minimal ? minimalExtensions : fullExtensions), [minimal, minimalExtensions, fullExtensions]);

	return (
		<div className='min-h-screen bg-background echo-editor'>
			<header className='border-b w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
				<div className='container flex h-14 items-center sticky'>
					<div className='mr-4 md:mr-1 hidden md:flex'>
						<a
							href='/'
							className='mr-4 md:mr-2 lg:mr-6 flex items-center lg:space-x-1 xl:space-x-2'
						>
							<svg
								viewBox='0 0 24 24'
								width='24'
								height='24'
								className='mr-2'
								fill='none'
								stroke='currentColor'
								strokeWidth='2'
								strokeLinecap='round'
								strokeLinejoin='round'
							>
								<path d='M12 7v10' />
								<path
									d='M8 9v6'
									opacity='0.7'
								/>
								<path
									d='M4 11v2'
									opacity='0.4'
								/>
								<path
									d='M16 9v6'
									opacity='0.7'
								/>
								<path
									d='M20 11v2'
									opacity='0.4'
								/>
								<rect
									x='10'
									y='5'
									width='4'
									height='14'
									fill='currentColor'
									opacity='0.1'
								/>
							</svg>
							<span className='font-bold'>Echo Editor React</span>
						</a>
					</div>
					<div className='flex flex-1 items-center justify-between space-x-2 md:justify-end'>
						<nav className='flex items-center gap-0.5'>
							<a
								className='inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground w-8 h-8'
								href='https://github.com/Seedsa/echo-editor'
								target='_blank'
								rel='noreferrer'
							>
								<svg
									viewBox='0 0 15 15'
									width='1.2em'
									height='1.2em'
									className='w-4 h-4'
								>
									<path
										fill='currentColor'
										fillRule='evenodd'
										d='M7.5.25a7.25 7.25 0 0 0-2.292 14.13c.363.066.495-.158.495-.35c0-.172-.006-.628-.01-1.233c-2.016.438-2.442-.972-2.442-.972c-.33-.838-.805-1.06-.805-1.06c-.658-.45.05-.441.05-.441c.728.051 1.11.747 1.11.747c.647 1.108 1.697.788 2.11.602c.066-.468.254-.788.46-.969c-1.61-.183-3.302-.805-3.302-3.583a2.8 2.8 0 0 1 .747-1.945c-.075-.184-.324-.92.07-1.92c0 0 .61-.194 1.994.744A7 7 0 0 1 7.5 3.756A7 7 0 0 1 9.315 4c1.384-.938 1.992-.743 1.992-.743c.396.998.147 1.735.072 1.919c.465.507.745 1.153.745 1.945c0 2.785-1.695 3.398-3.31 3.577c.26.224.492.667.492 1.343c0 .97-.009 1.751-.009 1.989c0 .194.131.42.499.349A7.25 7.25 0 0 0 7.499.25'
										clipRule='evenodd'
									/>
								</svg>
							</a>
							<ThemeToggle />
						</nav>
					</div>
				</div>
			</header>

			<main className='my-0 mx-auto max-w-[1024px] p-6'>
				<div className='mb-2 flex flex-wrap gap-2'>
					<button
						className='inline-flex items-center justify-center rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
						onClick={() => setLang('zhHans')}
					>
						中文
					</button>
					<button
						className='inline-flex items-center justify-center rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
						onClick={() => setLang('en')}
					>
						English
					</button>
					<button
						className='inline-flex items-center justify-center rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
						onClick={() => setDisabled(!disabled)}
					>
						{disabled ? 'Editable' : 'Readonly'}
					</button>
					<button
						className='inline-flex items-center justify-center rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
						onClick={() => setHideMenubar(!hideMenubar)}
					>
						{!hideMenubar ? 'Hide Menubar' : 'Show Menubar'}
					</button>
					<button
						className='inline-flex items-center justify-center rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
						onClick={() => setMinimal(!minimal)}
					>
						{minimal ? 'Full' : 'Minimal'}
					</button>
				</div>

				<div className='rounded-lg border bg-card text-card-foreground shadow-sm'>
					<EchoEditor
						key={minimal ? 'minimal' : 'full'}
						hideMenubar={hideMenubar || minimal}
						extensions={extensions}
						disabled={disabled}
						value={content}
						maxHeight={512}
						output='html'
						customFullscreen={true}
						onChange={(val) => setContent(typeof val === 'string' ? val : JSON.stringify(val))}
						onFullscreenChange={(isFullscreen) => {
							if (isFullscreen) {
								console.log('Entered fullscreen');
							}
						}}
					/>
				</div>

				<div className='mt-6 rounded-lg border bg-muted p-4'>
					<h3 className='mb-2 text-sm font-medium'>HTML Output</h3>
					<div className='rounded bg-muted-foreground/5 max-h-[500px] overflow-auto p-2'>
						<pre className='text-xs whitespace-pre-wrap break-all'>{content}</pre>
					</div>
				</div>
			</main>
		</div>
	);
}
