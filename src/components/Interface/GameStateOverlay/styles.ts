import styled from 'styled-components';

import {LITTLE_DESKTOP_BREAKPOINT} from '../../../constants/breakpoints';

export const StyledOverlay = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	height: 100%;
	width: 100%;
	box-sizing: border-box;
	background: rgba(0, 0, 0, 0.7);
	z-index: 10;
`;

export const StyledContainer = styled.div`
	display: flex;
	flex-direction: column;
	gap: 12px;
	align-items: center;
	text-align: center;
	color: white;
	font-size: 16px;
	padding: 12px 20px 20px;
	background-color: #5C5443;
	border-radius: 20px;
	/* Ограничиваем ширину: длинные тексты переносятся, а не растягивают попап */
	max-width: min(330px, calc(100vw - 32px));
	/* Ограничиваем высоту с отступами от краёв экрана: контент скроллится внутри */
	max-height: calc(100vh - 48px);
	max-height: calc(100dvh - 48px);

	@media (min-width: ${LITTLE_DESKTOP_BREAKPOINT}px) {
		font-size: 18px;
		padding: 20px 28px 28px;
		max-width: min(370px, calc(100vw - 32px));
	}	
`;

export const StyledTitle = styled.div`
	font-size: 20px;
	font-weight: bold;
	color: #2A1227;

	@media (min-width: ${LITTLE_DESKTOP_BREAKPOINT}px) {
		font-size: 24px;
	}	
`;

