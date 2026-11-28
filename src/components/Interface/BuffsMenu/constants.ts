import {BuffType} from '../../../engine/enums';
import {BUFF_CONFIG, REGENERATION_HEAL, REGENERATION_INTERVAL_MS} from '../../../engine/constants/buffs';

/** Слово «сердечко» в нужном склонении для количества восстанавливаемого здоровья */
const getHeartsLabel = (heal: number): string => {
	const lastDigit = heal % 10;
	const isTeen = heal % 100 >= 11 && heal % 100 <= 14;

	if (lastDigit === 1 && !isTeen) {
		return 'сердечко';
	}

	if (lastDigit >= 2 && lastDigit <= 4 && !isTeen) {
		return 'сердечка';
	}

	return 'сердечек';
};

/** Описания эффектов из конфига баффов: значения берутся из констант и не расходятся с игрой */
const DESCRIPTIONS: Record<BuffType, string> = {
	[BuffType.SPEED]: `+${BUFF_CONFIG[BuffType.SPEED].value} к скорости передвижения`,
	[BuffType.IMMORTALITY]: 'Игрок не получает урон',
	[BuffType.KILLER]: `+${BUFF_CONFIG[BuffType.KILLER].value} к урону любого оружия`,
	[BuffType.INVISIBILITY]: 'Игрок полупрозрачен, монстры видят его только вплотную',
	[BuffType.REGENERATION]: `Восстанавливает ${REGENERATION_HEAL} ${getHeartsLabel(REGENERATION_HEAL)} каждые ${REGENERATION_INTERVAL_MS / 1000} сек`,
	[BuffType.DISORIENTATION]: 'Управление инвертировано: влево и вправо, вверх и вниз меняются местами'
};

/** Порядок вывода: сначала баффы, затем дебафы */
const ORDER: BuffType[] = [
	BuffType.SPEED,
	BuffType.IMMORTALITY,
	BuffType.KILLER,
	BuffType.INVISIBILITY,
	BuffType.REGENERATION,
	BuffType.DISORIENTATION
];

export type BuffDescription = {
	type: BuffType;
	description: string;
};

/** Список баффов и дебафов для меню */
export const BUFF_DESCRIPTIONS: BuffDescription[] = ORDER.map((type) => ({
	type,
	description: DESCRIPTIONS[type]
}));

/** Пояснение про «Силу магии» под списком */
export const BUFFS_NOTE = '«Сила магии» удлиняет баффы и сокращает длительность дебафов';

/** Цвет названия дебафа в меню: тёмно-красный из конфига теряется на сером фоне попапа */
export const DEBUFF_LABEL_COLOR = '#FF6B6B';
