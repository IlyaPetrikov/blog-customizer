import React, { useState, useEffect } from 'react';
import { ArticleSettings } from './components/article-params-form/types';
import { defaultArticleState } from './constants/articleProps';
import Sidebar from './components/sidebar/Sidebar';
import ArrowButton from './ui/arrow-button/ArrowButton';
import ArticleParamsForm from './components/article-params-form/ArticleParamsForm';
import { Article } from './components/article';
import './styles/index.scss';

export default function App() {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);
	const [articleState, setArticleState] =
		useState<ArticleSettings>(defaultArticleState);

	useEffect(() => {
		const root = document.documentElement;
		root.style.setProperty(
			'--font-family',
			articleState.fontFamilyOption.value
		);
		root.style.setProperty('--font-size', articleState.fontSizeOption.value);
		root.style.setProperty('--font-color', articleState.fontColor.value);
		root.style.setProperty(
			'--container-width',
			articleState.contentWidth.value
		);
		root.style.setProperty('--bg-color', articleState.backgroundColor.value);
	}, [articleState]);

	return (
		<div className='app'>
			<ArrowButton
				isOpen={isSidebarOpen}
				onClick={() => setIsSidebarOpen((prev) => !prev)}
			/>

			<main className='article'>
				<Article />
			</main>

			<Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)}>
				<ArticleParamsForm
					articleState={articleState}
					setArticleState={setArticleState}
					onClose={() => setIsSidebarOpen(false)}
				/>
			</Sidebar>
		</div>
	);
}
