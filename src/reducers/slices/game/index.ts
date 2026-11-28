import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {INITIAL_ZOOM} from '../../../engine/constants/zoom';

import type {GameState, SlotMachineResult} from './types';

const gameSlice = createSlice({
	name: 'game',
	initialState: {
		zoom: INITIAL_ZOOM,
		isMobile: false,
		isTouchDevice: false,
		isPaused: false,
		isGameOver: false,
		isShopOpen: false,
		restartRequested: false,
		slotSpins: 0,
		slotResult: null
	} as GameState,
	reducers: {
		setZoom(state, {payload}: PayloadAction<number>) {
            state.zoom = payload;
		},
		setIsMobile(state, {payload}: PayloadAction<boolean>) {
			state.isMobile = payload;
		},
		setIsTouchDevice(state, {payload}: PayloadAction<boolean>) {
			state.isTouchDevice = payload;
		},
		setPaused(state, {payload}: PayloadAction<boolean>) {
			state.isPaused = payload;
		},
		setGameOver(state) {
			state.isGameOver = true;
		},
		/** Открыть магазин: игра встаёт на паузу, поверх показывается попап */
		openShop(state) {
			if (state.isGameOver) {
				return;
			}

			state.isShopOpen = true;
			state.isPaused = true;
		},
		/** Закрыть магазин и снять паузу */
		closeShop(state) {
			state.isShopOpen = false;
			state.isPaused = false;
		},
		requestRestart(state) {
			state.restartRequested = true;
		},
		/** Запрос вращения автомата: команду выполняет сцена — списывает монеты и выдаёт приз */
		requestSlotSpin(state) {
			state.slotSpins += 1;
		},
		setSlotResult(state, {payload}: PayloadAction<SlotMachineResult>) {
			state.slotResult = payload;
		},
		clearSlotResult(state) {
			state.slotResult = null;
		},
		/** Сброс флагов паузы/гейм-овера/рестарта: сцена вызывает при рестарте */
		clearGameFlags(state) {
			state.isPaused = false;
			state.isGameOver = false;
			state.isShopOpen = false;
			state.restartRequested = false;
			state.slotSpins = 0;
			state.slotResult = null;
		}
	}
});

export const {
	setZoom,
	setIsMobile,
	setIsTouchDevice,
	setPaused,
	setGameOver,
	openShop,
	closeShop,
	requestRestart,
	requestSlotSpin,
	setSlotResult,
	clearSlotResult,
	clearGameFlags
} = gameSlice.actions;
export const gameReducer = gameSlice.reducer;
