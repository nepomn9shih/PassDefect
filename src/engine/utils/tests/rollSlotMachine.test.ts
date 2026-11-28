import {SlotMachinePrize, SlotSymbols} from '../../enums';
import {rollSlotMachine} from '../rollSlotMachine';

describe('rollSlotMachine', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('возвращает три символа из допустимого набора', () => {
		const {symbols} = rollSlotMachine();

		expect(symbols).toHaveLength(3);
		symbols.forEach((symbol) => {
			expect(Object.values(SlotSymbols)).toContain(symbol);
		});
	});

	it('приз есть только при совпадении всех трёх символов', () => {
		const {symbols, prize} = rollSlotMachine();
		const isMatch = symbols.every((symbol) => symbol === symbols[0]);

		if (isMatch) {
			expect(prize).not.toBeNull();
		} else {
			expect(prize).toBeNull();
		}
	});

	it('три монеты дают денежный приз', () => {
		jest.spyOn(Math, 'random').mockReturnValue(0);

		const {symbols, prize} = rollSlotMachine();

		expect(symbols).toEqual([SlotSymbols.COIN, SlotSymbols.COIN, SlotSymbols.COIN]);
		expect(prize).toBe(SlotMachinePrize.MONEY);
	});

	it('три черепа дают приз черепами', () => {
		jest.spyOn(Math, 'random').mockReturnValue(0.5);

		const {symbols, prize} = rollSlotMachine();

		expect(symbols).toEqual([SlotSymbols.SKULL, SlotSymbols.SKULL, SlotSymbols.SKULL]);
		expect(prize).toBe(SlotMachinePrize.SCULLS);
	});

	it('три бафа дают баф', () => {
		jest.spyOn(Math, 'random').mockReturnValue(0.99);

		const {symbols, prize} = rollSlotMachine();

		expect(symbols).toEqual([SlotSymbols.BUFF, SlotSymbols.BUFF, SlotSymbols.BUFF]);
		expect(prize).toBe(SlotMachinePrize.BUFF);
	});

	it('без совпадения приза нет', () => {
		jest.spyOn(Math, 'random')
			.mockReturnValueOnce(0)
			.mockReturnValueOnce(0.5)
			.mockReturnValueOnce(0.99);

		const {symbols, prize} = rollSlotMachine();

		expect(symbols).toEqual([SlotSymbols.COIN, SlotSymbols.SKULL, SlotSymbols.BUFF]);
		expect(prize).toBeNull();
	});
});
