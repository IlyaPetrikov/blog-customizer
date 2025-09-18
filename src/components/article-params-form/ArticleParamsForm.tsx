import React, { useState, useEffect } from 'react';
import { ArticleSettings } from 'src/components/article-params-form/types';
import {
	defaultArticleState,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from '../../constants/articleProps';
import styles from './ArticleParamsForm.module.scss';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text';
import { Separator } from 'src/ui/separator';

type Props = {
	articleState: ArticleSettings;
	setArticleState: (s: ArticleSettings) => void;
	onClose: () => void;
};

export default function ArticleParamsForm({
	articleState,
	setArticleState,
	onClose,
}: Props) {
	const [formState, setFormState] = useState<ArticleSettings>(articleState);

	useEffect(() => {
		setFormState(articleState);
	}, [articleState]);

	function handleChange<K extends keyof ArticleSettings>(
		key: K,
		value: ArticleSettings[K]
	) {
		setFormState((prev) => ({ ...prev, [key]: value }));
	}

	function handleApply(e: React.FormEvent) {
		e.preventDefault();
		setArticleState(formState);
		onClose();
	}

	function handleReset() {
		setFormState(defaultArticleState);
		setArticleState(defaultArticleState);
	}

	return (
		<form className={styles.form} onSubmit={handleApply} onReset={handleReset}>
			<Text size={31} weight={800} uppercase>
				Задайте параметры
			</Text>

			<Select
				title='Шрифт'
				selected={formState.fontFamilyOption}
				options={fontFamilyOptions}
				onChange={(option) => handleChange('fontFamilyOption', option)}
			/>

			<RadioGroup
				name='fontSize'
				title='Размер шрифта'
				selected={formState.fontSizeOption}
				options={fontSizeOptions}
				onChange={(option) => handleChange('fontSizeOption', option)}
			/>

			<Select
				title='Цвет шрифта'
				selected={formState.fontColor}
				options={fontColors}
				onChange={(option) => handleChange('fontColor', option)}
			/>

			<Separator />

			<Select
				title='Цвет фона'
				selected={formState.backgroundColor}
				options={backgroundColors}
				onChange={(option) => handleChange('backgroundColor', option)}
			/>

			<Select
				title='Ширина статьи'
				selected={formState.contentWidth}
				options={contentWidthArr}
				onChange={(option) => handleChange('contentWidth', option)}
			/>

			<div className={styles.bottomContainer}>
				<Button
					title='Сбросить'
					type='clear'
					htmlType='button'
					onClick={handleReset}
				/>
				<Button title='Применить' type='apply' htmlType='submit' />
			</div>
		</form>
	);
}
