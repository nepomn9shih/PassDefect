import {AtlasesKeys} from '../../enums';
import type {MainScene} from '../../scenes';

export type BuildingConfig = {
	atlasKey: AtlasesKeys;
	normalFrame: string;
	activeFrame: string;
	scale: number;
	depth: number;
	/** Текст подсказки над постройкой в активном режиме, например "Войти - E" */
	hintText?: string;
};

export type BuildingProps = {
	scene: MainScene;
	x: number;
	y: number;
	config: BuildingConfig;
};

export type BuildingSpawnOptions = {
	frameWidth: number;
	frameHeight: number;
	scale: number;
	edgeMargin: number;
	/** Объекты (например спавнеры), с которыми постройка не должна пересекаться */
	avoidObjects?: BoundedObject[];
	/** Сколько раз перебросить позицию, если она пересекается с avoidObjects */
	maxAttempts?: number;
};

/** Любой объект срабатывания по границам картинки */
export type BoundedObject = {
	getBounds(output?: Phaser.Geom.Rectangle): Phaser.Geom.Rectangle;
};
