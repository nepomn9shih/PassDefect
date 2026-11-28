import {getRandomBuffType} from '../getRandomBuffType';
import {BuffType} from '../../enums';

describe('getRandomBuffType', () => {
	let randomSpy: jest.SpyInstance;

	beforeEach(() => {
		randomSpy = jest.spyOn(Math, 'random');
	});

	afterEach(() => {
		randomSpy.mockRestore();
	});

	it('should return speed when Math.random() returns 0', () => {
		randomSpy.mockReturnValue(0);

		expect(getRandomBuffType()).toBe(BuffType.SPEED);
	});

	it('should return immortality when Math.random() is in the second sixth', () => {
		randomSpy.mockReturnValue(0.3);

		expect(getRandomBuffType()).toBe(BuffType.IMMORTALITY);
	});

	it('should return killer when Math.random() is in the third sixth', () => {
		randomSpy.mockReturnValue(0.4);

		expect(getRandomBuffType()).toBe(BuffType.KILLER);
	});

	it('should return invisibility when Math.random() is in the fourth sixth', () => {
		randomSpy.mockReturnValue(0.55);

		expect(getRandomBuffType()).toBe(BuffType.INVISIBILITY);
	});

	it('should return disorientation when Math.random() is in the fifth sixth', () => {
		randomSpy.mockReturnValue(0.7);

		expect(getRandomBuffType()).toBe(BuffType.DISORIENTATION);
	});

	it('should return regeneration when Math.random() is close to 1', () => {
		randomSpy.mockReturnValue(0.9999999);

		expect(getRandomBuffType()).toBe(BuffType.REGENERATION);
	});

	it('should always return a valid buff type', () => {
		randomSpy.mockReturnValue(0.42);

		const results = Array.from({length: 10}, () => getRandomBuffType());

		results.forEach((buffType) => {
			expect(Object.values(BuffType)).toContain(buffType);
		});
	});
});
