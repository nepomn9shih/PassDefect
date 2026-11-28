import {
	BUFF_BASE_DURATION_MS,
	BUFF_DURATION_SYNC_STEP_MS,
	BUFF_CONFIG,
	INVISIBILITY_SIGHT,
	REGENERATION_HEAL,
	REGENERATION_INTERVAL_MS
} from '../../constants/buffs';
import {PLAYER_LEVEL_PARAMS} from '../../constants/player';
import {MainScene} from '../../scenes/MainScene';
import {BuffType} from '../../enums';
import type {BuffManagerProps, ActiveBuff} from './types';

/**
 * Менеджер временных эффектов (баффов) игрока.
 * Таймеры тикают в update(delta) сцены, поэтому во время паузы время баффов не идёт.
 */
export class BuffManager {
	scene: MainScene;
	private activeBuffs: Map<BuffType, ActiveBuff>;

	constructor({scene}: BuffManagerProps) {
		this.scene = scene;
		this.activeBuffs = new Map();
	}

	/** При создании и рестарте сцены активных баффов нет */
	setup() {
		this.scene.stateManager.resetBuffs();
	}

	/** Наложить бафф или дебаф: базовая длительность и «Сила магии» игрока */
	applyBuff(type: BuffType) {
		const {magicPower} = PLAYER_LEVEL_PARAMS[this.scene.player.level];
		const {isDebuff} = BUFF_CONFIG[type];
		// «Сила магии» усиливает баффы и ослабляет дебафы: длительность дебафа делится на коэффициент
		const duration = Math.round(
			isDebuff
				? BUFF_BASE_DURATION_MS / magicPower
				: BUFF_BASE_DURATION_MS * magicPower
		);
		const buff: ActiveBuff = {type, remaining: duration, duration, syncedRemaining: duration, tickElapsed: 0};
		this.activeBuffs.set(type, buff);
		this.syncBuff(buff);
	}

	/** Активен ли бафф этого типа */
	isActive(type: BuffType): boolean {
		return this.activeBuffs.has(type);
	}

	/** Прибавка к характеристике от активного баффа (0 — если бафф не активен) */
	getStatBonus(type: BuffType): number {
		return this.isActive(type) ? BUFF_CONFIG[type].value : 0;
	}

	/** Зона видимости монстров: при «Невидимости» игрок заметен только вплотную */
	getMonsterSight(baseSight: number): number {
		return this.isActive(BuffType.INVISIBILITY) ? INVISIBILITY_SIGHT : baseSight;
	}

	/** Тик таймеров баффов: вызывается из update сцены с дельтой кадра */
	update(delta: number) {
		if (!this.activeBuffs.size) {
			return;
		}

		this.activeBuffs.forEach((buff, type) => {
			const remaining = buff.remaining - delta;

			if (remaining <= 0) {
				this.activeBuffs.delete(type);
				this.scene.stateManager.removeBuff(type);
				return;
			}

			buff.remaining = remaining;
			this.tickBuff(buff, delta);
			this.syncBuff(buff);
		});
	}

	/** Периодические эффекты баффов: тикают вместе с таймером баффа */
	private tickBuff(buff: ActiveBuff, delta: number) {
		if (buff.type !== BuffType.REGENERATION) {
			return;
		}

		buff.tickElapsed += delta;
		if (buff.tickElapsed < REGENERATION_INTERVAL_MS) {
			return;
		}

		buff.tickElapsed -= REGENERATION_INTERVAL_MS;
		const {health, maxHealth} = this.scene.player;
		// Лечим только живого игрока и только если здоровье не полное
		if (health > 0 && health < maxHealth) {
			this.scene.player.healHealth(REGENERATION_HEAL);
		}
	}

	/** Отправляем остаток в стор с шагом BUFF_DURATION_SYNC_STEP_MS */
	private syncBuff(buff: ActiveBuff) {
		const roundedRemaining = Math.ceil(buff.remaining / BUFF_DURATION_SYNC_STEP_MS) * BUFF_DURATION_SYNC_STEP_MS;

		if (roundedRemaining === buff.syncedRemaining) {
			return;
		}

		buff.syncedRemaining = roundedRemaining;
		this.scene.stateManager.setBuff({type: buff.type, remaining: roundedRemaining, duration: buff.duration});
	}
}
