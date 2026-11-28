import {SlotMachinePrize, SlotSymbols} from '../enums';

/** Стоимость одного вращения игрового автомата */
export const SLOT_MACHINE_COST = 100;

/** Приз за комбинацию из монет */
export const SLOT_MONEY_PRIZE = 1000;

/** Приз за комбинацию из черепов */
export const SLOT_SCULLS_PRIZE = 5;

/** Символы на барабанах */
export const SLOT_MACHINE_SYMBOLS: SlotSymbols[] = [
	SlotSymbols.COIN,
	SlotSymbols.SKULL,
	SlotSymbols.BUFF
];

/** Какой приз даёт совпадение из трёх одинаковых символов */
export const SLOT_MACHINE_PRIZES: Record<SlotSymbols, SlotMachinePrize> = {
	[SlotSymbols.COIN]: SlotMachinePrize.MONEY,
	[SlotSymbols.SKULL]: SlotMachinePrize.SCULLS,
	[SlotSymbols.BUFF]: SlotMachinePrize.BUFF
};
