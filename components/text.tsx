'use client';
import React from 'react';
import { motion } from 'motion/react';
import AnimatedText from './animated-text';

function Text({ text = 'Baby blue' }: { text: string }) {
	const lineVariants = {
		initial: {
			width: 0,
		},
		animate: {
			width: '100%',
			transition: {
				duration: 1,
				delay: 0.5,
				ease: [0.05, 0.26, 0.25, 0.94] as [number, number, number, number],
			},
		},
	};

	return (
		<div className='text-foreground relative flex w-full items-center justify-center gap-10 text-[16vw] lg:text-[11vw] leading-[0.9] font-bold'>
			<AnimatedText
				text={text}
				initial={{ y: '100%', opacity: 0 }}
				animate={{ y: '0%', opacity: 1 }}
				stagger={0.04}
				transition={{
					duration: 0.8,
					delay: 2,
					ease: [0.05, 0.26, 0.25, 0.94],
				}}
				delay={1}
				maskHeight='100%'
			/>
			<motion.div
				className='bg-foreground/30 absolute bottom-0 h-px w-full'
				variants={lineVariants}
				initial='initial'
				animate='animate'
			/>
		</div>
	);
}

export default Text;
