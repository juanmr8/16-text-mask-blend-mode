import AnimatedText from '@/components/animated-text';

export default function AnimatedTextDemo() {
	return (
		<div className='bg-background text-foreground min-h-screen'>
			<div className='mx-auto max-w-5xl space-y-16 px-8 py-16'>
				{/* Header */}
				<header className='space-y-4'>
					<h1 className='text-5xl font-bold'>Masked Text Animation</h1>
					<p className='text-muted-foreground text-lg'>
						Play with the invisible placeholder + overflow mask technique
					</p>
				</header>

				{/* Example 1: From Bottom */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>From Bottom</h2>
						<code className='text-muted-foreground block text-sm'>
							{`initial={{ y: '100%', opacity: 0 }}`}
							<br />
							{`animate={{ y: '0%', opacity: 1 }}`}
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text='Hello World'
							initial={{ y: '100%', opacity: 0 }}
							animate={{ y: '0%', opacity: 1 }}
							transition={{ duration: 0.8, ease: [0.05, 0.26, 0.25, 0.94] }}
							stagger={0.03}
							className='text-5xl font-bold'
						/>
					</div>
				</section>

				{/* Example 2: From Side */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>From Side</h2>
						<code className='text-muted-foreground block text-sm'>
							{`initial={{ x: '-80px' }}`}
							<br />
							{`animate={{ x: '0px' }}`}
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text='Slide In Text'
							initial={{ x: '-80px' }}
							animate={{ x: '0px' }}
							transition={{ duration: 0.75, ease: [0.05, 0.26, 0.25, 0.94] }}
							stagger={0.009}
							className='text-5xl font-bold'
						/>
					</div>
				</section>

				{/* Example 3: Scale */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>Scale</h2>
						<code className='text-muted-foreground block text-sm'>
							{`initial={{ scale: 0, opacity: 0 }}`}
							<br />
							{`animate={{ scale: 1, opacity: 1 }}`}
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text='Pop In'
							initial={{ scale: 0, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							transition={{ duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] }}
							stagger={0.05}
							className='text-5xl font-bold'
						/>
					</div>
				</section>

				{/* Example 4: Rotate + Scale */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>Rotate + Scale</h2>
						<code className='text-muted-foreground block text-sm'>
							{`initial={{ scale: 0, rotate: -180, opacity: 0 }}`}
							<br />
							{`animate={{ scale: 1, rotate: 0, opacity: 1 }}`}
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text='Spin In'
							initial={{ scale: 0, rotate: -180, opacity: 0 }}
							animate={{ scale: 1, rotate: 0, opacity: 1 }}
							transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
							stagger={0.04}
							className='text-5xl font-bold'
						/>
					</div>
				</section>

				{/* Example 5: Word-level */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>
							Word-Level Animation
						</h2>
						<code className='text-muted-foreground block text-sm'>
							{`animateBy='word'`}
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text='Each word appears separately'
							animateBy='word'
							initial={{ y: '100%', opacity: 0 }}
							animate={{ y: '0%', opacity: 1 }}
							transition={{ duration: 0.6 }}
							stagger={0.15}
							className='text-4xl font-bold'
						/>
					</div>
				</section>

				{/* Example 6: Line-level */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>
							Line-Level Animation
						</h2>
						<code className='text-muted-foreground block text-sm'>
							{`animateBy='line'`}
							<br />
							{`text={'Line 1\\nLine 2\\nLine 3'}`}
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text={'Poetry or titles\nLine by line\nWith style'}
							animateBy='line'
							initial={{ x: '-100px', opacity: 0 }}
							animate={{ x: '0px', opacity: 1 }}
							transition={{ duration: 0.7 }}
							stagger={0.25}
							className='text-4xl font-bold'
						/>
					</div>
				</section>

				{/* Example 7: Custom Complex */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>Your Playground</h2>
						<code className='text-muted-foreground block text-sm'>
							Combine any Motion properties: x, y, scale, rotate, opacity, etc.
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text='Experiment freely'
							initial={{ y: '50%', x: '-50px', scale: 0.5, opacity: 0 }}
							animate={{ y: '0%', x: '0px', scale: 1, opacity: 1 }}
							transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
							stagger={0.02}
							className='text-5xl font-bold'
						/>
					</div>
				</section>

				{/* Example 8: Custom Mask Dimensions */}
				<section className='space-y-4'>
					<div>
						<h2 className='mb-2 text-2xl font-semibold'>
							Custom Mask Dimensions
						</h2>
						<code className='text-muted-foreground block text-sm'>
							{`maskHeight='120%' maskWidth='calc(100% + 200px)'`}
						</code>
					</div>
					<div className='rounded-lg border p-12'>
						<AnimatedText
							text='Custom overflow'
							initial={{ x: '-150px', opacity: 0 }}
							animate={{ x: '0px', opacity: 1 }}
							transition={{ duration: 1, ease: [0.05, 0.26, 0.25, 0.94] }}
							stagger={0.03}
							maskHeight='120%'
							maskWidth='calc(100% + 200px)'
							className='text-5xl font-bold'
						/>
					</div>
				</section>

				{/* Footer with tips */}
				<footer className='border-t pt-8'>
					<h3 className='mb-4 text-xl font-semibold'>Tips</h3>
					<ul className='text-muted-foreground space-y-2'>
						<li>
							• The mask technique works with any Motion animation properties
						</li>
						<li>
							• Use <code>stagger</code> to delay each character/word/line
						</li>
						<li>
							• Use <code>delay</code> to delay the entire animation
						</li>
						<li>
							• Respects <code>prefers-reduced-motion</code> by default
						</li>
						<li>
							• Tweak <code>maskHeight</code> and <code>maskWidth</code> if
							characters get clipped
						</li>
						<li>
							• Default mask: <code>height: &apos;110%&apos;</code>,{' '}
							<code>width: &apos;calc(100% + 105px)&apos;</code>
						</li>
					</ul>
				</footer>
			</div>
		</div>
	);
}
