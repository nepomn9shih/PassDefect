import styled from 'styled-components';

import {LITTLE_DESKTOP_BREAKPOINT} from '../../../constants/breakpoints';
import type {ButtonProps} from './types';

export const StyledButton = styled.button<ButtonProps>`
	padding: ${({$compact}) => ($compact ? '6px 16px' : '8px 24px')};
	font-size: ${({$compact}) => ($compact ? '15px' : '20px')};
	color: white;
	background: ${({variation}) => variation};
	border: none;
	border-radius: 8px;
	cursor: pointer;
	width: 100%;

	@media (min-width: ${LITTLE_DESKTOP_BREAKPOINT}px) {
		padding: ${({$compact}) => ($compact ? '8px 20px' : '8px 24px')};
		font-size: ${({$compact}) => ($compact ? '17px' : '20px')};
	}

	&:hover {
		/* Прозрачность вместо отдельного hover-цвета: работает с любым фоном */
		opacity: 0.85;
	}

	&:disabled {
		opacity: 0.5;
		cursor: default;
	}
`;
