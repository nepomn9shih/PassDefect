import {StyledImage, StyledLayout, StyledNotPortraitWarning, StyledTopHud} from './styles'
import {PlayerBar} from './PlayerBar';
import {BuffsBar} from './BuffsBar';
import {WeaponsBar} from './WeaponsBar';
import {GameStateOverlay} from './GameStateOverlay';
import {ShopOverlay} from './ShopOverlay';
import {useIsMobile} from '../../hooks/useIsMobile';
import {useIsPortrait} from '../../hooks/useIsPortrait';
import rotateLogo from '../../assets/rotate-logo.png';

export const Interface = () => {
    const isMobile = useIsMobile();
    const isPortrait = useIsPortrait();

    if (isMobile && isPortrait) {
        return (
            <StyledNotPortraitWarning>
                Пожалуйста разверните экран горизонтально!
                <StyledImage src={rotateLogo} />
            </StyledNotPortraitWarning>
        );
    }

    return (
        <StyledLayout>
            <StyledTopHud>
                <PlayerBar />
                <BuffsBar />
            </StyledTopHud>
            <WeaponsBar />
            <GameStateOverlay />
            <ShopOverlay />
        </StyledLayout>
    );
};