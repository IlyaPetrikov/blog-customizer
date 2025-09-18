import arrow from 'src/images/arrow.svg';
import React from 'react';
import styles from './ArrowButton.module.scss';
import clsx from 'clsx';

type ArrowButtonProps = {
	isOpen: boolean;
	onClick: () => void;
};

export default function ArrowButton({ isOpen, onClick }: ArrowButtonProps) {
	return (
		<button
			className={`${styles.container} ${isOpen ? styles.container_open : ''}`}
			onClick={onClick}
			tabIndex={0}
			aria-label='Открыть/Закрыть форму параметров статьи'>
			<img
				src={arrow}
				alt='иконка стрелочки'
				className={clsx(styles.arrow, { [styles.arrow_open]: isOpen })}
			/>
		</button>
	);
}
