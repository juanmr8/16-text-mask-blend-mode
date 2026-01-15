'use client';
import Text from '../components/text';
import { motion } from 'framer-motion';
const TITLES = ['The Rooms', 'Were so', 'Much', 'Colder', 'Then'];
const circleVariants = {
	initial: {
		scale: 0,
	},
	animate: {
		scale: 1,
		transition: {
			duration: 0.5,
			ease: [0, 0, 0.2, 1] as const, // Custom ease-out
		},
	},
};
export default function Page() {
	return (
		<div className='relative h-[200vh] overflow-x-hidden cursor-none'>
			<div className='bg-background flex h-screen w-full flex-col justify-between mix-blend-lighten'>
				<div className='flex items-center justify-center pt-8'>
					<motion.div
						className='bg-foreground size-[40px] rounded-full'
						variants={circleVariants}
						initial='initial'
						animate='animate'
					/>
				</div>
				<div className='flex flex-col items-center justify-center gap-2'>
					{TITLES.map(title => (
						<Text key={title} text={title}  />
					))}
				</div>
			</div>

			<div className='sticky bottom-0 z-[-1] h-[calc(100%+15px)] overflow-hidden'>
				{/* <div className='bg-foreground/30 absolute inset-0' /> */}
				<video
					src='/video.mp4'
					autoPlay
					loop
					muted
					playsInline
					className='h-full w-full object-cover'
				/>
			</div>
		</div>
	);
}
