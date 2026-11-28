import type {Building, BuildingSpawnOptions, BoundedObject} from '../../classes/Building';
import type {MainScene} from '../../scenes';
import {getRandomNumber} from '../../utils/getRandomNumber';
import {BUILDING_MAX_SPAWN_ATTEMPTS} from './constants';
import type {BuildingFactory, BuildingsManagerProps} from './types';

/** Менеджер построек: спавн и общие проверки пересечений */
export class BuildingsManager {
	scene: MainScene;
	buildings: Building[] = [];
	// Переиспользуемые прямоугольники: не создаём объекты в update-цикле
	private readonly footprintRect = new Phaser.Geom.Rectangle();
	private readonly objectRect = new Phaser.Geom.Rectangle();
	private readonly candidateRect = new Phaser.Geom.Rectangle();

	constructor({scene}: BuildingsManagerProps) {
		this.scene = scene;
	}

	spawn<T extends Building>(
		create: BuildingFactory<T>,
		options: BuildingSpawnOptions
	): T | undefined {
		const position = this.getRandomPosition(options);

		if (!position) {
			return undefined;
		}

		const building = create(position.x, position.y);
		this.buildings.push(building);
		return building;
	}

	/** Первая постройка, с границами картинки которой пересекается объект */
	getBuildingAt(object: BoundedObject): Building | undefined {
		const bounds = object.getBounds(this.objectRect);

		return this.buildings.find((building) =>
			Phaser.Geom.Intersects.RectangleToRectangle(
				building.getFootprint(this.footprintRect),
				bounds
			)
		);
	}

	/** Проверяет, пересекается ли объект с картинкой хотя бы одной постройки */
	isUnderAnyBuilding(object: BoundedObject): boolean {
		return Boolean(this.getBuildingAt(object));
	}

	private getRandomPosition({
		frameWidth,
		frameHeight,
		scale,
		edgeMargin,
		avoidObjects = [],
		maxAttempts = BUILDING_MAX_SPAWN_ATTEMPTS
	}: BuildingSpawnOptions): {x: number; y: number} | undefined {
		const map = this.scene.map.map;

		if (!map) {
			return undefined;
		}

		const halfWidth = (frameWidth * scale) / 2;
		const halfHeight = (frameHeight * scale) / 2;
		const minX = halfWidth + edgeMargin;
		const maxX = map.widthInPixels - halfWidth - edgeMargin;
		const minY = halfHeight + edgeMargin;
		const maxY = map.heightInPixels - halfHeight - edgeMargin;

		if (maxX <= minX || maxY <= minY) {
			return undefined;
		}

		let position = {
			x: getRandomNumber(minX, maxX),
			y: getRandomNumber(minY, maxY)
		};

		// Перебрасываем позицию, пока она не освободится от avoidObjects (или не кончатся попытки)
		for (let attempt = 0; attempt < maxAttempts; attempt++) {
			if (this.isPositionFree(position, frameWidth, frameHeight, scale, avoidObjects)) {
				break;
			}

			position = {
				x: getRandomNumber(minX, maxX),
				y: getRandomNumber(minY, maxY)
			};
		}

		return position;
	}

	private isPositionFree(
		{x, y}: {x: number; y: number},
		frameWidth: number,
		frameHeight: number,
		scale: number,
		avoidObjects: BoundedObject[]
	): boolean {
		const width = frameWidth * scale;
		const height = frameHeight * scale;
		const candidate = this.candidateRect.setTo(
			x - width / 2,
			y - height / 2,
			width,
			height
		);

		return !avoidObjects.some((object) =>
			Phaser.Geom.Intersects.RectangleToRectangle(candidate, object.getBounds(this.objectRect))
		);
	}
}
