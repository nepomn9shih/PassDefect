import {memo, useCallback} from 'react';
import {useDispatch} from 'react-redux';

import {useGame} from '../../../reducers/selectors';
import {closeShop} from '../../../reducers/slices';
import {CloseButton} from '../../ui-kit';
import {StyledOverlay, StyledTitle} from '../GameStateOverlay/styles';
import {StyledShopContainer} from './styles';

/** Попап магазина: игра на паузе, закрывается крестиком */
export const ShopOverlay = memo(() => {
	const dispatch = useDispatch();
	const {isShopOpen} = useGame();

	const onClose = useCallback(() => {
		dispatch(closeShop());
	}, [dispatch]);

	if (!isShopOpen) {
		return <></>;
	}

	return (
		<StyledOverlay>
			<StyledShopContainer>
				<CloseButton
					onClick={onClose}
					aria-label="Закрыть магазин"
				/>
				<StyledTitle>Магазин</StyledTitle>
			</StyledShopContainer>
		</StyledOverlay>
	);
});
