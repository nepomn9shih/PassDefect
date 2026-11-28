import styled, {keyframes} from 'styled-components';

import {Button} from '../../../ui-kit';
import type {StyledReelStripProps} from './types';

/** Непрерывный сдвиг ленты вниз: лента из 6 ячеек (два повтора набора), поэтому сдвиг на -50% бесшовно зацикливается */
const reelSpin = keyframes`
	from {
		transform: translateY(-50%);
	}
	to {
		transform: translateY(0);
	}
`;

/** Финальный символ доезжает сверху и слегка отпружинивает при остановке */
const reelStop = keyframes`
	0% {
		transform: translateY(-100%);
	}
	70% {
		transform: translateY(6%);
	}
	100% {
		transform: translateY(0);
	}
`;

export const StyledSlotMachine = styled.div`
	display: flex;
	flex-direction: column;
	gap: 12px;
	align-items: center;
	width: 100%;
`;

export const StyledMessage = styled.div`
	/* Ширина зарезервирована под самое длинное сообщение: попап не прыгает, пока текст пуст или сменился */
	min-width: 320px;
	min-height: 24px;
	text-align: center;
	font-size: 16px;
	font-weight: bold;
	color: #ffffff;
`;

export const StyledReels = styled.div`
	display: flex;
	gap: 12px;
`;

export const StyledReel = styled.div`
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 64px;
	height: 96px;
	overflow: hidden;
	background: #3B3428;
	border: 2px solid #2A1227;
	border-radius: 12px;
`;

/** Лента из повторяющихся символов: крутится со своей скоростью, пока барабан не остановлен */
export const StyledReelStrip = styled.div<StyledReelStripProps>`
	display: flex;
	flex-direction: column;
	animation: ${reelSpin} ${({$duration}) => $duration ?? '0.5s'} linear infinite;
`;

export const StyledStripSymbol = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	height: 96px;
`;

/** Финальный символ на остановившемся барабане */
export const StyledReelSymbol = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100%;
	height: 100%;
	animation: ${reelStop} 0.35s ease-out;
`;

export const StyledSymbolIcon = styled.img`
	width: 40px;
	height: 40px;
`;

/** Надпись на кнопке вращения: текст и иконка монеты по центру строки */
export const StyledSpinLabel = styled.span`
	display: inline-flex;
	align-items: center;
	gap: 4px;
`;

/** Кнопка вращения: по ширине под контент, а не на всю ширину автомата */
export const StyledSpinButton = styled(Button)`
	width: fit-content;
`;

/** Иконка монеты на кнопке вращения */
export const StyledButtonIcon = styled.img`
	width: 20px;
	height: 20px;
`;
