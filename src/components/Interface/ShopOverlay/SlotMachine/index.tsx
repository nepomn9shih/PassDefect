import {memo, useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';

import coinIcon from '../../../../assets/coin-logo.png';
import scullIcon from '../../../../assets/scull-logo.png';
import {SlotSymbols} from '../../../../engine/enums';
import {SLOT_MACHINE_COST, SLOT_MACHINE_SYMBOLS} from '../../../../engine/constants/slot-machine';
import {useGame, usePlayer} from '../../../../reducers/selectors';
import {clearSlotResult, requestSlotSpin} from '../../../../reducers/slices';
import {Button} from '../../../ui-kit';
import {
	REEL_KEYS,
	REEL_SPIN_DURATIONS,
	REEL_STOP_STAGGER_MS,
	SLOT_BUFF_SYMBOL,
	SLOT_INITIAL_MESSAGE,
	SLOT_LOSE_MESSAGE,
	SLOT_MESSAGES,
	SPIN_DURATION_MS
} from './constants';
import {
	StyledBuffSymbol,
	StyledButtonIcon,
	StyledMessage,
	StyledReel,
	StyledReelStrip,
	StyledReelSymbol,
	StyledReels,
	StyledSlotMachine,
	StyledSpinLabel,
	StyledStripSymbol,
	StyledSymbolIcon
} from './styles';

const INITIAL_REELS: SlotSymbols[] = [SlotSymbols.COIN, SlotSymbols.SKULL, SlotSymbols.BUFF];

/** Лента каждого барабана: набор символов, сдвинутый по фазе и повторённый дважды для бесшовного цикла */
const REEL_STRIPS: SlotSymbols[][] = REEL_KEYS.map((_, reelIndex) => {
	const strip = [...SLOT_MACHINE_SYMBOLS, ...SLOT_MACHINE_SYMBOLS];

	return strip.map((_, position) => strip[(position + reelIndex) % strip.length]);
});

const SYMBOL_ICONS: Partial<Record<SlotSymbols, string>> = {
	[SlotSymbols.COIN]: coinIcon,
	[SlotSymbols.SKULL]: scullIcon
};

/** Игровой автомат в магазине: барабаны крутятся с разными скоростями и останавливаются по очереди */
export const SlotMachine = memo(() => {
	const dispatch = useDispatch();
	const {money} = usePlayer();
	const {slotResult} = useGame();
	const [reels, setReels] = useState<SlotSymbols[]>(INITIAL_REELS);
	const [isSpinning, setIsSpinning] = useState(false);
	const [stoppedReels, setStoppedReels] = useState<number>(REEL_KEYS.length);
	const [message, setMessage] = useState(SLOT_INITIAL_MESSAGE);

	const onSpin = useCallback(() => {
		if (isSpinning) {
			return;
		}

		setMessage('');
		setStoppedReels(0);
		setIsSpinning(true);
		dispatch(requestSlotSpin());
	}, [dispatch, isSpinning]);

	// Игра вернула результат: барабаны останавливаются по очереди слева направо
	useEffect(() => {
		if (!slotResult || !isSpinning) {
			return;
		}

		const timeouts = REEL_KEYS.map((_, index) => window.setTimeout(() => {
			setStoppedReels(index + 1);

			// Последний барабан: автомат остановлен полностью
			if (index === REEL_KEYS.length - 1) {
				setReels(slotResult.symbols);
				setMessage(slotResult.prize ? SLOT_MESSAGES[slotResult.prize] : SLOT_LOSE_MESSAGE);
				setIsSpinning(false);
				dispatch(clearSlotResult());
			}
		}, SPIN_DURATION_MS + index * REEL_STOP_STAGGER_MS));

		return () => timeouts.forEach((timeout) => clearTimeout(timeout));
	}, [slotResult, isSpinning, dispatch]);

	const renderSymbol = (symbol: SlotSymbols) => {
		const icon = SYMBOL_ICONS[symbol];

		return icon
			? <StyledSymbolIcon src={icon} alt={symbol} />
			: <StyledBuffSymbol>{SLOT_BUFF_SYMBOL}</StyledBuffSymbol>;
	};

	return (
		<StyledSlotMachine>
			<StyledMessage>{message}</StyledMessage>
			<StyledReels>
				{REEL_KEYS.map((reel, index) => {
					// Остановившийся барабан показывает свой финальный символ
					const finalSymbol = slotResult && index < stoppedReels
						? slotResult.symbols[index]
						: !isSpinning
							? reels[index]
							: null;

					return (
						<StyledReel key={reel}>
							{finalSymbol !== null ? (
								<StyledReelSymbol>
									{renderSymbol(finalSymbol)}
								</StyledReelSymbol>
							) : (
								<StyledReelStrip $duration={REEL_SPIN_DURATIONS[index]}>
									{REEL_STRIPS[index].map((symbol, position) => (
										<StyledStripSymbol key={`${reel}-${position}`}>
											{renderSymbol(symbol)}
										</StyledStripSymbol>
									))}
								</StyledReelStrip>
							)}
						</StyledReel>
					);
				})}
			</StyledReels>
			<Button
				onClick={onSpin}
				disabled={isSpinning || money < SLOT_MACHINE_COST}
			>
				<StyledSpinLabel>
					Крутить {SLOT_MACHINE_COST}
					<StyledButtonIcon src={coinIcon} alt="" />
				</StyledSpinLabel>
			</Button>
		</StyledSlotMachine>
	);
});
