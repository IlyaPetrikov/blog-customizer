import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import styles from './Sidebar.module.scss';

type Props = {
	isOpen: boolean;
	onClose: () => void;
	children: React.ReactNode;
};

export default function Sidebar({ isOpen, onClose, children }: Props) {
	const ref = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		function handleClick(e: MouseEvent) {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				onClose();
			}
		}
		if (isOpen) {
			document.addEventListener('mousedown', handleClick);
		}
		return () => document.removeEventListener('mousedown', handleClick);
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<>
			<div className={clsx(styles.backdrop, styles.open)}>
				<aside ref={ref} className={clsx(styles.sidebar, styles.open)}>
					{children}
				</aside>
			</div>
		</>
	);
}
