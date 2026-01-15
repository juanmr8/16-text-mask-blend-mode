'use client';
import React from 'react';
import { motion, type Transition, useReducedMotion } from 'motion/react';
import { twMerge } from 'tailwind-merge';

type AnimationUnit = 'character' | 'word' | 'line';

interface AnimatedTextProps {
	/** Text content to animate. For line-level animation, use \n to separate lines */
	text: string;
	/** Accessible label (defaults to text content) */
	ariaLabel?: string;
	/** Additional CSS classes */
	className?: string;
	/** Animate by character, word, or line. For 'line', separate lines with \n */
	animateBy?: AnimationUnit;
	/** Motion initial state - full control over animation. Pass any valid Motion properties */
	initial?: any;
	/** Motion animate state - full control over animation. Pass any valid Motion properties */
	animate?: any;
	/** Transition configuration */
	transition?: Transition;
	/** Stagger delay between units in seconds */
	stagger?: number;
	/** Initial delay before animation starts in seconds */
	delay?: number;
	/** Height of the overflow mask container (default: '110%') */
	maskHeight?: string;
	/** Width of the overflow mask container (default: 'calc(100% + 105px)') */
	maskWidth?: string;
	/** Render as specific HTML element */
	as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
	/** ARIA role (optional, for semantic flexibility) */
	role?: string;
	/** Respect prefers-reduced-motion (defaults to true) */
	respectMotionPreference?: boolean;
}

function AnimatedText({
	text,
	ariaLabel,
	className = '',
	animateBy = 'character',
	initial = { y: '100%', opacity: 0 },
	animate = { y: '0%', opacity: 1 },
	transition = {
		duration: 0.8,
		ease: [0.05, 0.26, 0.25, 0.94],
	},
	stagger = 0.03,
	delay = 0,
	maskHeight = '110%',
	maskWidth = 'calc(100% + 105px)',
	as: Component = 'span',
	role,
	respectMotionPreference = true,
}: AnimatedTextProps) {
	// Split text into words
	const words = text.split(' ');
	const prefersReducedMotion = useReducedMotion();

	// If user prefers reduced motion, use simple fade
	const shouldReduceMotion = respectMotionPreference && prefersReducedMotion;
	const finalInitial = shouldReduceMotion ? { opacity: 0 } : initial;
	const finalAnimate = shouldReduceMotion ? { opacity: 1 } : animate;
	const finalTransition = shouldReduceMotion ? { duration: 0.3 } : transition;
	const finalStagger = shouldReduceMotion ? 0 : stagger;
	const finalDelay = shouldReduceMotion ? 0 : delay;

	// Line-level animation
	if (animateBy === 'line') {
		const lines = text.split('\n');
		return (
			<Component
				aria-label={ariaLabel ?? text}
				role={role}
				className={twMerge('relative', className)}
			>
				{lines.map((line, lineIndex) => (
					<span key={`line-${lineIndex}`} className='relative block'>
						{/* Invisible line maintains the layout space */}
						<span className='invisible' aria-hidden='true'>
							{line}
						</span>

						{/* Absolute positioned container for animation */}
						<span
							className='absolute top-0 bottom-0 left-0 overflow-hidden'
							style={{ height: maskHeight, width: maskWidth }}
						>
							<motion.span
								className='block text-left'
								initial={finalInitial}
								animate={finalAnimate}
								transition={{
									...finalTransition,
									delay: finalDelay + lineIndex * finalStagger,
								}}
							>
								{line}
							</motion.span>
						</span>
					</span>
				))}
			</Component>
		);
	}

	// Word-level animation
	if (animateBy === 'word') {
		return (
			<Component
				aria-label={ariaLabel ?? text}
				role={role}
				className={twMerge('relative', className)}
			>
				{words.map((word, wordIndex) => (
					<span key={`word-${wordIndex}`} className='relative inline-block'>
						{/* Invisible word maintains the layout space */}
						<span className='invisible' aria-hidden='true'>
							{word}
						</span>

						{/* Absolute positioned container for animation */}
						<span
							className='absolute top-0 bottom-0 left-0 overflow-hidden'
							style={{ height: maskHeight, width: maskWidth }}
						>
							<motion.span
								className='block text-left'
								initial={finalInitial}
								animate={finalAnimate}
								transition={{
									...finalTransition,
									delay: finalDelay + wordIndex * finalStagger,
								}}
							>
								{word}
							</motion.span>
						</span>

						{/* Add space after each word except the last one */}
						{wordIndex < words.length - 1 && (
							<span className='inline-block' aria-hidden='true'>
								&nbsp;
							</span>
						)}
					</span>
				))}
			</Component>
		);
	}

	// Character-level animation
	return (
		<Component
			aria-label={ariaLabel ?? text}
			role={role}
			className={twMerge('relative', className)}
		>
			{words.map((word, wordIndex) => (
				<span key={`word-${wordIndex}`} className='relative inline-block'>
					{word.split('').map((char, charIndex) => {
						// Calculate total character index for stagger timing
						const totalCharIndex =
							words.slice(0, wordIndex).reduce((sum, w) => sum + w.length, 0) +
							charIndex;

						return (
							<span
								key={`char-${wordIndex}-${charIndex}`}
								className='relative inline-block'
							>
								{/* Invisible char maintains the layout space */}
								<span className='invisible' aria-hidden='true'>
									{char}
								</span>

								{/* Absolute positioned container for animation */}
								<div
									className='absolute top-0 bottom-0 left-0 overflow-hidden'
									style={{ height: maskHeight, width: maskWidth }}
								>
									<motion.span
										className='block text-left'
										initial={finalInitial}
										animate={finalAnimate}
										transition={{
											...finalTransition,
											delay: finalDelay + totalCharIndex * finalStagger,
										}}
									>
										{char}
									</motion.span>
								</div>
							</span>
						);
					})}
					{/* Add space after each word except the last one */}
					{wordIndex < words.length - 1 && (
						<span className='inline-block' aria-hidden='true'>
							&nbsp;
						</span>
					)}
				</span>
			))}
		</Component>
	);
}

export default AnimatedText;
