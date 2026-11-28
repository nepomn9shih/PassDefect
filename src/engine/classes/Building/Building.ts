import {TEXT_SCALE} from '../../constants';
import {Z_INDEXES} from '../../constants/zindexes';
import type {MainScene} from '../../scenes';
import {BUILDING_HINT_OFFSET_Y, BUILDING_HINT_STYLE} from './constants';
import type {BuildingConfig, BuildingProps} from './types';

/**
 * Базовая постройка на карте.
 * Общая логика: отрисовка, активный кадр с подсказкой и площадь застройки.
 */
export class Building extends Phaser.GameObjects.Sprite {
	scene: MainScene;
	readonly config: BuildingConfig;
	isPlayerInside = false;
	protected hint?: Phaser.GameObjects.Text;

	constructor({scene, x, y, config}: BuildingProps) {
		super(scene, x, y, config.atlasKey, config.normalFrame);
		this.scene = scene;
		this.config = config;
		this.setScale(config.scale);
		this.setDepth(config.depth);
		this.scene.add.existing(this);

		if (config.hintText) {
			this.createHint(config.hintText);
		}
	}

	setPlayerInside(isInside: boolean) {
		if (this.isPlayerInside === isInside) {
			return;
		}

		this.isPlayerInside = isInside;
		this.setFrame(isInside ? this.config.activeFrame : this.config.normalFrame);
		// Подсказка видна, только пока игрок на территории постройки
		this.hint?.setVisible(isInside);
	}

	/** Действие при входе в постройку; переопределяется конкретными зданиями */
	interact(): void {}

	/** Границы картинки: по ним определяются и подсветка, и скрытие объектов под постройкой */
	getFootprint(output?: Phaser.Geom.Rectangle): Phaser.Geom.Rectangle {
		return this.getBounds(output);
	}

	destroy(fromScene?: boolean) {
		this.hint?.destroy();
		super.destroy(fromScene);
	}

	private createHint(text: string) {
		this.hint = this.scene.add.text(
			this.x,
			this.y - this.displayHeight / 2 - BUILDING_HINT_OFFSET_Y,
			text,
			BUILDING_HINT_STYLE
		)
			.setOrigin(0.5)
			.setDepth(Z_INDEXES.buildingHint)
			.setResolution(TEXT_SCALE)
			.setVisible(false);
		// Тап по подсказке заменяет клавишу E на мобильных устройствах
		this.hint.setInteractive({useHandCursor: true});
		this.hint.on('pointerup', () => {
			if (this.isPlayerInside) {
				this.interact();
			}
		});
	}
}
