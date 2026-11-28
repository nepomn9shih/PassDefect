import {SlotMachinePrize} from '../../../../engine/enums';
import {SLOT_MONEY_PRIZE, SLOT_SCULLS_PRIZE} from '../../../../engine/constants/slot-machine';
import {BUFF_CONFIG} from '../../../../engine/constants/buffs';
import type {SlotMachineResult} from '../../../../reducers/slices/game/types';

/** Сколько ещё крутится анимация после получения результата от игры */
export const SPIN_DURATION_MS = 1500;

/** Скорость вращения каждого барабана: как в настоящем автомате, у всех своя */
export const REEL_SPIN_DURATIONS = ['0.4s', '0.52s', '0.64s'] as const;

/** Задержка между остановками барабанов слева направо */
export const REEL_STOP_STAGGER_MS = 280;

/** Стабильные ключи барабанов */
export const REEL_KEYS = ['left', 'center', 'right'] as const;

/** Сообщения о призе над барабанами (кроме баффа: его сообщение зависит от выпавшего баффа) */
export const SLOT_MESSAGES: Record<Exclude<SlotMachinePrize, SlotMachinePrize.BUFF>, string> = {
	[SlotMachinePrize.MONEY]: `Вы выиграли ${SLOT_MONEY_PRIZE} монет`,
	[SlotMachinePrize.SCULLS]: `Вы выиграли ${SLOT_SCULLS_PRIZE} черепов`
};

/** Сообщение о призе по результату вращения */
export const getSlotMessage = ({prize, buff}: SlotMachineResult): string => {
	if (!prize) {
		return SLOT_LOSE_MESSAGE;
	}

	if (prize === SlotMachinePrize.BUFF) {
		return buff
			? `На тебя наложили ${BUFF_CONFIG[buff].isDebuff ? 'дебаф' : 'бафф'}: ${BUFF_CONFIG[buff].label}`
			: SLOT_LOSE_MESSAGE;
	}

	return SLOT_MESSAGES[prize];
};

/** Приветствие при входе в магазин, до первого вращения */
export const SLOT_INITIAL_MESSAGE = 'Крути барабан и выигрывай';

/** Сообщение при невыигрышной комбинации */
export const SLOT_LOSE_MESSAGE = 'Ты ничего не выиграл - попробуй еще';
