import {openShop} from '../../../reducers/slices';
import {Building} from '../Building';
import {SHOP_CONFIG} from './constants';
import type {ShopProps} from './types';

/** Магазин на карте: подсвечивается, когда игрок находится на его территории */
export class Shop extends Building {
	constructor({scene, x, y}: ShopProps) {
		super({scene, x, y, config: SHOP_CONFIG});
	}

	/** Вход в магазин по клавише E или тапу по подсказке */
	interact(): void {
		this.scene.store.dispatch(openShop());
	}
}
