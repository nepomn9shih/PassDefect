import {combineReducers} from 'redux';

import {
	buffsReducer,
	gameReducer,
	playerReducer,
	weaponReducer
} from './slices';

export const rootReducer = combineReducers({
	game: gameReducer,
	player: playerReducer,
	weapon: weaponReducer,
	buffs: buffsReducer
});
