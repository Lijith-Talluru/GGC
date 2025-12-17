import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export interface ChromaItem {
	image: string;
	title: string;
	subtitle: string;
	handle?: string;
	location?: string;
	borderColor?: string;
	gradient?: string;
	url?: string;
}

export interface ChromaGridProps {
	items?: ChromaItem[];
	className?: string;
	radius?: number;
	damping?: number;
	fadeOut?: number;
	ease?: string;
}

type SetterFn = (v: number | string) => void;

const containerStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: 'auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    justifyItems: 'center',
    alignItems: 'stretch',
    gap: '16px',
    padding: '8px',
    boxSizing: 'border-box'
};

const cardStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    maxWidth: 320,
    height: 380,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderStyle: 'solid',
    borderColor: 'transparent',
    cursor: 'pointer',
    transition: 'border-color 300ms',
    boxSizing: 'border-box'
};

const footerGridStyle: React.CSSProperties = {
	display: 'grid',
	gridTemplateColumns: '1fr auto',
	gap: '6px 12px',
	padding: 12,
	color: '#fff',
	minHeight: 80,
	boxSizing: 'border-box'
};

const imageWrapperStyle: React.CSSProperties = {
    position: 'relative',
    zIndex: 10,
    flex: 1,
    padding: 10,
    boxSizing: 'border-box',
    height: 280
};

const ChromaGrid: React.FC<ChromaGridProps> = ({
	items,
	className = '',
	radius = 300,
	damping = 0.45,
	fadeOut = 0.6,
	ease = 'power3.out'
}) => {
	const rootRef = useRef<HTMLDivElement>(null);
	const fadeRef = useRef<HTMLDivElement>(null);
	const setX = useRef<SetterFn | null>(null);
	const setY = useRef<SetterFn | null>(null);
	const pos = useRef({ x: 0, y: 0 });

	const demo: ChromaItem[] = [
		{
			image: 'https://i.pravatar.cc/300?img=8',
			title: 'Alex Rivera',
			subtitle: 'Full Stack Developer',
			handle: '@alexrivera',
			borderColor: '#4F46E5',
			gradient: 'linear-gradient(145deg,#4F46E5,#000)',
			url: 'https://github.com/'
		},
		{
			image: 'https://i.pravatar.cc/300?img=11',
			title: 'Jordan Chen',
			subtitle: 'DevOps Engineer',
			handle: '@jordanchen',
			borderColor: '#10B981',
			gradient: 'linear-gradient(210deg,#10B981,#000)',
			url: 'https://linkedin.com/in/'
		},
		{
			image: 'https://i.pravatar.cc/300?img=3',
			title: 'Morgan Blake',
			subtitle: 'UI/UX Designer',
			handle: '@morganblake',
			borderColor: '#F59E0B',
			gradient: 'linear-gradient(165deg,#F59E0B,#000)',
			url: 'https://dribbble.com/'
		},
		{
			image: 'https://i.pravatar.cc/300?img=16',
			title: 'Casey Park',
			subtitle: 'Data Scientist',
			handle: '@caseypark',
			borderColor: '#EF4444',
			gradient: 'linear-gradient(195deg,#EF4444,#000)',
			url: 'https://kaggle.com/'
		},
		{
			image: 'https://i.pravatar.cc/300?img=25',
			title: 'Sam Kim',
			subtitle: 'Mobile Developer',
			handle: '@thesamkim',
			borderColor: '#8B5CF6',
			gradient: 'linear-gradient(225deg,#8B5CF6,#000)',
			url: 'https://github.com/'
		},
		{
			image: 'https://i.pravatar.cc/300?img=60',
			title: 'Tyler Rodriguez',
			subtitle: 'Cloud Architect',
			handle: '@tylerrod',
			borderColor: '#06B6D4',
			gradient: 'linear-gradient(135deg,#06B6D4,#000)',
			url: 'https://aws.amazon.com/'
		}
	];

	const data = items?.length ? items : demo;

	useEffect(() => {
		const el = rootRef.current;
		if (!el) return;
		setX.current = gsap.quickSetter(el, '--x', 'px') as SetterFn;
		setY.current = gsap.quickSetter(el, '--y', 'px') as SetterFn;
		const { width, height } = el.getBoundingClientRect();
		pos.current = { x: width / 2, y: height / 2 };
		setX.current(pos.current.x);
		setY.current(pos.current.y);
	}, []);

	const moveTo = (x: number, y: number) => {
		gsap.to(pos.current, {
			x,
			y,
			duration: damping,
			ease,
			onUpdate: () => {
				setX.current?.(pos.current.x);
				setY.current?.(pos.current.y);
			},
			overwrite: true
		});
	};

	const handleMove = (e: React.PointerEvent) => {
		const r = rootRef.current!.getBoundingClientRect();
		moveTo(e.clientX - r.left, e.clientY - r.top);
		gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
	};

	const handleLeave = () => {
		gsap.to(fadeRef.current, {
			opacity: 1,
			duration: fadeOut,
			overwrite: true
		});
	};

	const handleCardClick = (url?: string) => {
		if (url) window.open(url, '_blank', 'noopener,noreferrer');
	};

	const handleCardMove: React.MouseEventHandler<HTMLElement> = (e) => {
		const c = e.currentTarget as HTMLElement;
		const rect = c.getBoundingClientRect();
		c.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
		c.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
	};

	return (
		<div
			ref={rootRef}
			onPointerMove={handleMove}
			onPointerLeave={handleLeave}
			className={className}
			style={{
				...containerStyle,
				'--r': `${radius}px`,
				'--x': '50%',
				'--y': '50%'
			} as any}
		>
			{data.map((c, i) => (
				<article
					key={i}
					onMouseMove={handleCardMove}
					onClick={() => handleCardClick(c.url)}
					style={{
						...cardStyle,
						background: c.gradient,
						'--card-border': c.borderColor || 'transparent',
						'--spotlight-color': 'rgba(255,255,255,0.3)'
					} as any}
				>
					<div
						style={{
							position: 'absolute',
							inset: 0,
							pointerEvents: 'none',
							transition: 'opacity 500ms',
							zIndex: 20,
							opacity: 0,
							background:
								'radial-gradient(circle at var(--mouse-x) var(--mouse-y), var(--spotlight-color), transparent 70%)'
						}}
						className="chroma-spot"
					/>
					<div style={imageWrapperStyle}>
						<img
							src={c.image}
							alt={c.title}
							loading="lazy"
							style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}
						/>
					</div>
					<footer style={footerGridStyle}>
						<h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>{c.title}</h3>
						{c.handle && (
							<span style={{ fontSize: '0.95rem', opacity: 0.8, textAlign: 'right' }}>{c.handle}</span>
						)}
						<p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.85 }}>{c.subtitle}</p>
						{c.location && (
							<span style={{ fontSize: '0.85rem', opacity: 0.85, textAlign: 'right' }}>{c.location}</span>
						)}
					</footer>
				</article>
			))}
			<div
				className="chroma-mask"
				style={{
					position: 'absolute',
					inset: 0,
					pointerEvents: 'none',
					zIndex: 30,
					backdropFilter: 'grayscale(1) brightness(0.78)',
					WebkitBackdropFilter: 'grayscale(1) brightness(0.78)',
					background: 'rgba(0,0,0,0.001)',
					maskImage:
						'radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,0.10) 30%,rgba(0,0,0,0.22)45%,rgba(0,0,0,0.35)60%,rgba(0,0,0,0.50)75%,rgba(0,0,0,0.68)88%,white 100%)',
					WebkitMaskImage:
						'radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,0.10) 30%,rgba(0,0,0,0.22)45%,rgba(0,0,0,0.35)60%,rgba(0,0,0,0.50)75%,rgba(0,0,0,0.68)88%,white 100%)'
				}}
			/>
			<div
				ref={fadeRef}
				style={{
					position: 'absolute',
					inset: 0,
					pointerEvents: 'none',
					transition: 'opacity 250ms',
					zIndex: 40,
					backdropFilter: 'grayscale(1) brightness(0.78)',
					WebkitBackdropFilter: 'grayscale(1) brightness(0.78)',
					background: 'rgba(0,0,0,0.001)',
					maskImage:
						'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.90)30%,rgba(255,255,255,0.78)45%,rgba(255,255,255,0.65)60%,rgba(255,255,255,0.50)75%,rgba(255,255,255,0.32)88%,transparent 100%)',
					WebkitMaskImage:
						'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.90)30%,rgba(255,255,255,0.78)45%,rgba(255,255,255,0.65)60%,rgba(255,255,255,0.50)75%,rgba(255,255,255,0.32)88%,transparent 100%)',
					opacity: 1
				}}
			/>
		</div>
	);
};

export default ChromaGrid;


