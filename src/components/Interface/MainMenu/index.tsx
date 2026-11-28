import {memo} from 'react';

import {Button} from '../../ui-kit';
import {ButtonColors} from '../../ui-kit/Button/enums';

import type {MainMenuProps} from './types';

/** Основное меню оверлея паузы/гейм-овера с кнопками действий */
export const MainMenu = memo(({
	onResume,
	onRestart,
	onControls,
	onHero,
	onBuffs,
	isGameOver
}: MainMenuProps) => (
	<>
		<Button $compact onClick={onRestart}>Заново</Button>
		<Button $compact onClick={onHero}>Герой</Button>
		<Button $compact onClick={onBuffs}>Бафы</Button>
		<Button $compact onClick={onControls}>Управление</Button>
		{!isGameOver && (
			<Button
				$compact
				onClick={onResume}
				variation={ButtonColors.YELLOW}
			>
				Продолжить
			</Button>
		)}
	</>
));
