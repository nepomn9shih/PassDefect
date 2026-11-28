import type {BuffType, SlotMachinePrize, SlotSymbols} from '../../../engine/enums';

export type SlotMachineResult = {
    symbols: SlotSymbols[];
    prize: SlotMachinePrize | null;
    /** Выпавший бафф: заполняется только для приза BUFF */
    buff: BuffType | null;
};

export type GameState = {
    zoom: number;
    isMobile: boolean;
    isTouchDevice: boolean;
    isPaused: boolean;
    isGameOver: boolean;
    isShopOpen: boolean;
    restartRequested: boolean;
    /** Счётчик команд «крутить»: инкремент — запрос на вращение автомата */
    slotSpins: number;
    /** Результат вращения, который игра записала после списания монет и выдачи приза */
    slotResult: SlotMachineResult | null;
}
