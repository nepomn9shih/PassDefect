import {BuffType} from '../engine/enums';
import speedIcon from '../assets/buffs/speed.svg';
import immortalityIcon from '../assets/buffs/immortality.svg';
import killerIcon from '../assets/buffs/killer.svg';
import invisibilityIcon from '../assets/buffs/invisibility.svg';
import disorientationIcon from '../assets/buffs/disorientation.svg';
import regenerationIcon from '../assets/buffs/regeneration.svg';
import buffIcon from '../assets/buffs/buff.svg';

/** Иконки баффов для HUD и меню */
export const BUFF_ICONS: Record<BuffType, string> = {
	[BuffType.SPEED]: speedIcon,
	[BuffType.IMMORTALITY]: immortalityIcon,
	[BuffType.KILLER]: killerIcon,
	[BuffType.INVISIBILITY]: invisibilityIcon,
	[BuffType.DISORIENTATION]: disorientationIcon,
	[BuffType.REGENERATION]: regenerationIcon
};

/** Дефолтная иконка бафа для слот-машины */
export const DEFAULT_BUFF_ICON = buffIcon;
