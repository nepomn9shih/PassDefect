export type MainMenuProps = {
    onResume: () => void;
    onRestart: () => void;
    onControls: () => void;
    onHero: () => void;
    onBuffs: () => void;
    isGameOver: boolean;
};
