import {Scene} from 'phaser';

import {
    FONT_FAMILY_STYLE,
    LOADING_BOX_HEIGHT,
    LOADING_BOX_SCREEN_RATIO,
    LOADING_BOX_WIDTH,
    TEXT_SCALE
} from '../constants';
import {AtlasesKeys, SceneNames} from '../enums';
import {MAP_ATLASES} from '../assets/map';
import {DPR} from '../constants/zoom';
import {MONSTERS_ATLASES} from '../assets/monsters';
import {PLAYER_ATLASES} from '../assets/player';
import {OBJECTS_ATLASES} from '../assets/objects';
import type {GameStore} from '../types';
import {WEAPON_ATLASES} from '../assets/weapon';
import {INTERFACE_ATLASES} from '../assets/interface';

export class BootScene extends Scene {
    store: GameStore;

    constructor(store: GameStore) {
        super(SceneNames.BOOT);
        this.store = store;
    }

    preload() {
		// По умолчанию одновременно загружается 32 файла, можно изменить
		// this.load.maxParallelDownloads = 16;

		this.load.on('loaderror', (file: Phaser.Loader.File) => {
			const message = `Error: Image not loaded. File url: ${file.url}`;
			// логируем ошибки загрузки
			console.log(message);
		});

		// Загружаем конфиги тайловых карт
		this.loadTileMap();
		// Загружаем изображения
		this.loadImages();
		// Загружаем атлас с игровыми объектами
		this.loadAtlas();
		// Создаем прогресс-бар загрузки файлов игры
		this.createLoadingBar();
	}

	loadImages() {
		// this.load.image('image', Image);
	}

	loadTileMap() {
		// Картинка тайлов для карты
		this.load.image(
			AtlasesKeys.SWAMP_PLANET_LEVEL_MAP,
			MAP_ATLASES[AtlasesKeys.SWAMP_PLANET_LEVEL_MAP].imgUrl
		);
		// Конфиги карт созданные в Tiled в формате JSON (TMJ)
		this.load.tilemapTiledJSON(
			AtlasesKeys.SWAMP_PLANET_LEVEL_MAP,
			MAP_ATLASES[AtlasesKeys.SWAMP_PLANET_LEVEL_MAP].jsonUrl
		);
	}

	loadAtlas() {
		Object.keys(MONSTERS_ATLASES).forEach((key) => {
            this.load.atlas(
                `${key}`,
                MONSTERS_ATLASES[key].imgUrl,
                MONSTERS_ATLASES[key].jsonUrl
            );
		});

		Object.keys(INTERFACE_ATLASES).forEach((key) => {
            this.load.atlas(
                `${key}`,
                INTERFACE_ATLASES[key].imgUrl,
                INTERFACE_ATLASES[key].jsonUrl
            );
		});

		Object.keys(WEAPON_ATLASES).forEach((key) => {
            this.load.atlas(
                `${key}`,
                WEAPON_ATLASES[key].imgUrl,
                WEAPON_ATLASES[key].jsonUrl
            );
		});

		Object.keys(PLAYER_ATLASES).forEach((key) => {
            this.load.atlas(
                `${key}`,
                PLAYER_ATLASES[key].imgUrl,
                PLAYER_ATLASES[key].jsonUrl
            );
		});

		this.load.atlas(
			AtlasesKeys.MAP_OBJECTS,
			OBJECTS_ATLASES[AtlasesKeys.MAP_OBJECTS].imgUrl,
			OBJECTS_ATLASES[AtlasesKeys.MAP_OBJECTS].jsonUrl
		);

		this.load.atlas(
			AtlasesKeys.PICK_UP_OBJECTS,
			OBJECTS_ATLASES[AtlasesKeys.PICK_UP_OBJECTS].imgUrl,
			OBJECTS_ATLASES[AtlasesKeys.PICK_UP_OBJECTS].jsonUrl
		);

		this.load.atlas(
			AtlasesKeys.SPAWNERS,
			OBJECTS_ATLASES[AtlasesKeys.SPAWNERS].imgUrl,
			OBJECTS_ATLASES[AtlasesKeys.SPAWNERS].jsonUrl
		);

		this.load.atlas(
			AtlasesKeys.SHOP,
			OBJECTS_ATLASES[AtlasesKeys.SHOP].imgUrl,
			OBJECTS_ATLASES[AtlasesKeys.SHOP].jsonUrl
		);
	}

	createLoadingBar() {
		const width = this.cameras.main.width;
		const height = this.cameras.main.height;
		// На узких экранах DPR-масштаб раздул бы лоадер шире экрана: ограничиваем шириной канваса
		const loadingScale = Math.min(DPR, width / (LOADING_BOX_WIDTH * LOADING_BOX_SCREEN_RATIO));

		// Создание текста при загрузке
		const loadingText = this.make.text({
			x: width / 2,
			y: height / 2 - 100,
			text: 'Загружаем игру',
			style: {
				fontFamily: FONT_FAMILY_STYLE,
				fontSize: '20px',
				color: '#ffffff'
			}
		});
		loadingText
			.setOrigin(0.5, 0.5)
			.setResolution(TEXT_SCALE)
			.setScale(loadingScale);

		// Создаие рамки прогресс-бара загрузки
		const progressBox = this.add.graphics();

		// Создание полосы загрузки
		const progressBar = this.add.graphics();
		progressBox
			.fillStyle(0x393D48, 1)
			.fillRoundedRect(
				(width - LOADING_BOX_WIDTH * loadingScale) / 2,
				(height - LOADING_BOX_HEIGHT * loadingScale) / 2,
				LOADING_BOX_WIDTH * loadingScale,
				LOADING_BOX_HEIGHT * loadingScale,
				10 * loadingScale
			);

		// Обработчик события начала процесса загрузки
		this.load.on('progress', function(value: number) {
			progressBar.clear();
			progressBar.fillStyle(0x8b3ffd, 1);
			progressBar.fillRoundedRect(
				(width - LOADING_BOX_WIDTH * loadingScale) / 2,
				(height - LOADING_BOX_HEIGHT * loadingScale) / 2,
				LOADING_BOX_WIDTH * value * loadingScale,
				LOADING_BOX_HEIGHT * loadingScale,
				10 * loadingScale
			);
		});

		// Обработчик события завершения загрузки
		this.load.on('complete', function() {
			progressBar.destroy();
			progressBox.destroy();
			loadingText.destroy();
		});
	}

	create() {
		// После загрузки запускаем главную сцену
		this.scene.start(SceneNames.MAIN);
	}
}
