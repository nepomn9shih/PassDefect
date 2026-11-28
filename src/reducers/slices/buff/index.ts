import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

import type {BuffType} from '../../../engine/enums';
import type {BuffState, BuffsState} from './types';

const initialBuffsState: BuffsState = {
	active: {}
};

const buffsSlice = createSlice({
	name: 'buffs',
	initialState: initialBuffsState,
	reducers: {
		setBuff(state, {payload}: PayloadAction<BuffState>) {
			state.active[payload.type] = payload;
		},
		removeBuff(state, {payload}: PayloadAction<BuffType>) {
			delete state.active[payload];
		},
		/** Сброс активных баффов: сцена вызывает при рестарте */
		resetBuffs() {
			return initialBuffsState;
		}
	}
});

export const {setBuff, removeBuff, resetBuffs} = buffsSlice.actions;
export const buffsReducer = buffsSlice.reducer;
