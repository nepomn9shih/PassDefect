import {SlotMachinePrize, SlotSymbols} from '../enums';
import {SLOT_MACHINE_PRIZES, SLOT_MACHINE_SYMBOLS} from '../constants/slot-machine';
import {getRandomNumber} from './getRandomNumber';

export type SlotMachineRoll = {
	symbols: SlotSymbols[];
	prize: SlotMachinePrize | null;
};

/** Результат вращения: три случайных символа; приз только если все три совпали */
export const rollSlotMachine = (): SlotMachineRoll => {
	const symbols = [0, 1, 2].map(
		() => SLOT_MACHINE_SYMBOLS[getRandomNumber(0, SLOT_MACHINE_SYMBOLS.length)]
	);
	const prize = symbols.every((symbol) => symbol === symbols[0])
		? SLOT_MACHINE_PRIZES[symbols[0]]
		: null;

	return {symbols, prize};
};
