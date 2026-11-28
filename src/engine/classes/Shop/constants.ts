import {AtlasesKeys, ShopVariations} from '../../enums';
import {Z_INDEXES} from '../../constants/zindexes';
import {isTouchDevice} from '../../../utils/isTouchDevice';
import type {BuildingConfig, BuildingSpawnOptions} from '../Building';

export const SHOP_INITIAL_SCALE = 0.2;

export const SHOP_FRAME_WIDTH = 700;
export const SHOP_FRAME_HEIGHT = 760;

export const SHOP_EDGE_MARGIN = 200;

export const SHOP_CONFIG = {
	atlasKey: AtlasesKeys.SHOP,
	normalFrame: ShopVariations.NORMAL,
	activeFrame: ShopVariations.ACTIVE,
	scale: SHOP_INITIAL_SCALE,
	depth: Z_INDEXES.buildings,
	// На мобильных нет клавиши: вход по тапу на подсказку
	hintText: isTouchDevice() ? 'Войти' : 'Войти - E'
} as const satisfies BuildingConfig;

export const SHOP_SPAWN_OPTIONS = {
	frameWidth: SHOP_FRAME_WIDTH,
	frameHeight: SHOP_FRAME_HEIGHT,
	scale: SHOP_INITIAL_SCALE,
	edgeMargin: SHOP_EDGE_MARGIN
} as const satisfies BuildingSpawnOptions;
