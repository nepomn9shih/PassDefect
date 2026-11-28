import type {ButtonHTMLAttributes} from 'react';

export type CloseButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	/** Отступ крестика от верхнего края родителя */
	top?: string;
	/** Отступ крестика от правого края родителя */
	right?: string;
};

/** Пропсы styled-компонента с transient-пропсами позиционирования: не попадают в DOM */
export type StyledCloseButtonProps = CloseButtonProps & {
	$top?: string;
	$right?: string;
};

