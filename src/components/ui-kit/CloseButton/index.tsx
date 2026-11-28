import {memo} from 'react';

import {StyledCloseButton} from './styles';

import type {CloseButtonProps} from './types';

/** Крестик закрытия попапа: абсолютное позиционирование в углу родителя */
export const CloseButton = memo(({top, right, ...props}: CloseButtonProps) => (
	<StyledCloseButton
		className="ui-kit-close-button"
		type="button"
		aria-label="Закрыть"
		$top={top}
		$right={right}
		{...props}
	>
		✕
	</StyledCloseButton>
));
