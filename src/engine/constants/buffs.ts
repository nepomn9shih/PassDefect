import {BuffType} from '../enums';

/** Базовая длительность баффа в мс */
export const BUFF_BASE_DURATION_MS = 30000;

/** Шаг синхронизации остатка баффа с UI в мс: чтобы не гонять стор на каждом кадре */
export const BUFF_DURATION_SYNC_STEP_MS = 100;

/** Зона видимости монстров при активном баффе «Невидимость» */
export const INVISIBILITY_SIGHT = 20;

/** Прозрачность спрайтов игрока при активном баффе «Невидимость» */
export const PLAYER_INVISIBILITY_ALPHA = 0.4;

/** Интервал регенерации: раз в сколько мс восстанавливается сердечко */
export const REGENERATION_INTERVAL_MS = 7000;

/** Сколько здоровья восстанавливается за тик регенерации */
export const REGENERATION_HEAL = 1;

export type BuffConfig = {
	/** Название баффа для UI */
	label: string;
	/** Цвет полоски баффа в HUD */
	color: string;
	/** Сила эффекта: прибавка к характеристике игрока */
	value: number;
	/** Дебаф: негативный эффект, «Сила магии» сокращает его длительность */
	isDebuff?: boolean;
};

/** Конфигурация каждого баффа */
export const BUFF_CONFIG: Record<BuffType, BuffConfig> = {
	// Зелёная полоска: +60 к скорости уровня
	[BuffType.SPEED]: {label: 'Скорость', color: '#28A745', value: 60},
	// Жёлтая полоска: игрок не получает урон
	[BuffType.IMMORTALITY]: {label: 'Бессмертие', color: '#FFD700', value: 0},
	// Синяя полоска: +2 к урону любого оружия игрока
	[BuffType.KILLER]: {label: 'Убийца', color: '#1E90FF', value: 2},
	// Серая полоска: игрок полупрозрачный, монстры видят только вплотную
	[BuffType.INVISIBILITY]: {label: 'Невидимость', color: '#808080', value: 0},
	// Красная полоска: управление игрока инвертируется
	[BuffType.DISORIENTATION]: {label: 'Дизориентация', color: '#DC3545', value: 0, isDebuff: true},
	// Розовая полоска: раз в 7 секунд восстанавливается 1 сердечко
	[BuffType.REGENERATION]: {label: 'Регенерация', color: '#FF69B4', value: 0}
};
