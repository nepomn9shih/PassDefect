import {FONT_FAMILY_STYLE} from '../../constants';

/** Отступ подсказки над верхней границей постройки */
export const BUILDING_HINT_OFFSET_Y = 12;

/** Стиль текста подсказки над постройкой */
export const BUILDING_HINT_STYLE = {
	fontFamily: FONT_FAMILY_STYLE,
	fontSize: '13px',
	color: '#ffffff',
	stroke: '#1d1d1d',
	strokeThickness: 3
} as const satisfies Phaser.Types.GameObjects.Text.TextStyle;
