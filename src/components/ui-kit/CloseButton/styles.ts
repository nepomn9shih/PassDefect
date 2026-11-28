import styled from 'styled-components';

import type {StyledCloseButtonProps} from './types';

export const StyledCloseButton = styled.button<StyledCloseButtonProps>`
	position: absolute;
	top: ${({$top}) => $top ?? '8px'};
	right: ${({$right}) => $right ?? '8px'};
	display: flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	padding: 0;
	font-size: 22px;
	font-weight: bold;
	line-height: 1;
	color: #2A1227;
	background: transparent;
	border: none;
	border-radius: 50%;
	cursor: pointer;

	&:hover {
		background: rgba(42, 18, 39, 0.15);
	}
`;
