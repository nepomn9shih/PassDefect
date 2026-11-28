import type {Building} from '../../classes/Building';
import type {MainScene} from '../../scenes';

export type BuildingsManagerProps = {
	scene: MainScene;
};

export type BuildingFactory<T extends Building = Building> = (x: number, y: number) => T;
