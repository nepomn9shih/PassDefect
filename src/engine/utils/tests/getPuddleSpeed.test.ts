import {getPuddleSpeed} from '../getPuddleSpeed';
import type {PuddleArea} from '../getPuddleSpeed';

const PUDDLE: PuddleArea = {
    x: 100,
    y: 100,
    displayWidth: 60,
    displayHeight: 40,
    active: true
};

describe('getPuddleSpeed', () => {
	it('should not change the speed outside the puddle', () => {
		expect(getPuddleSpeed(150, 100, 100, [PUDDLE])).toBe(100);
		expect(getPuddleSpeed(100, 150, 40, [PUDDLE])).toBe(40);
		expect(getPuddleSpeed(100, 100, 100, [])).toBe(100);
	});

	it('should slow down the speed on the puddle', () => {
		expect(getPuddleSpeed(110, 100, 100, [PUDDLE])).toBe(50);
		expect(getPuddleSpeed(100, 120, 150, [PUDDLE])).toBe(100);
	});

	it('should keep the crawl speed on the puddle for slow units', () => {
		expect(getPuddleSpeed(100, 100, 40, [PUDDLE])).toBe(20);
		expect(getPuddleSpeed(100, 100, 10, [PUDDLE])).toBe(20);
	});

	it('should ignore destroyed puddles', () => {
		const destroyed = {...PUDDLE, active: false};

		expect(getPuddleSpeed(100, 100, 100, [destroyed])).toBe(100);
	});
});
