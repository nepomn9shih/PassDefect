import type {BuffType} from '../../enums';
import type {MainScene} from '../../scenes/MainScene';

export type BuffManagerProps = {
	scene: MainScene;
};

export type ActiveBuff = {
	type: BuffType;
	remaining: number;
	duration: number;
	/** Остаток, отправленный в стор последним: чтобы не диспатчить на каждом кадре */
	syncedRemaining: number;
	/** Накопитель для периодических эффектов (например, тик регенерации) */
	tickElapsed: number;
};
