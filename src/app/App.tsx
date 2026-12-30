import { ExperienceProvider, useExperience } from './ExperienceContext';
import { AtelierShell } from '../components/AtelierShell';
import { OpeningCover } from '../scenes/OpeningCover';
import { SecretInvitationScene } from '../scenes/SecretInvitationScene';
import { MemoryMuseumScene } from '../scenes/MemoryMuseumScene';
import { LivingPhotoCollectionScene } from '../scenes/LivingPhotoCollectionScene';
import { PhotoExperienceScene } from '../scenes/PhotoExperienceScene';
import { InteractiveScrapbookScene } from '../scenes/InteractiveScrapbookScene';
import { LoveLetterScene } from '../scenes/LoveLetterScene';
import { CupidsDreamScene } from '../scenes/CupidsDreamScene';
import { SakuraGardenScene } from '../scenes/SakuraGardenScene';
import { BirthdayCelebrationScene } from '../scenes/BirthdayCelebrationScene';
import { BirthdayWishScene } from '../scenes/BirthdayWishScene';
import { MusicBoxScene } from '../scenes/MusicBoxScene';
import { LoveMeterScene } from '../scenes/LoveMeterScene';
import { ReasonsJarScene } from '../scenes/ReasonsJarScene';
import { SecretArtistAtelierScene } from '../scenes/SecretArtistAtelierScene';
import { TreasureBoxScene } from '../scenes/TreasureBoxScene';
import { GiftGatewayScene } from '../scenes/GiftGatewayScene';
import { IndividualGiftRevealScene } from '../scenes/IndividualGiftRevealScene';
import { GiftCollectionScene } from '../scenes/GiftCollectionScene';
import { FinalBirthdayLetterScene } from '../scenes/FinalBirthdayLetterScene';
import { GrandFinaleScene } from '../scenes/GrandFinaleScene';
import { UpcomingChapterNotice } from '../scenes/UpcomingChapterNotice';

function ActiveScene() {
  const { currentChapter } = useExperience();

  switch (currentChapter.id) {
    // Phase 01
    case 'opening-cover':
      return <OpeningCover />;
    // Phase 02
    case 'secret-invitation':
      return <SecretInvitationScene />;
    case 'memory-museum':
      return <MemoryMuseumScene />;
    case 'photo-collection':
      return <LivingPhotoCollectionScene />;
    case 'photo-experience':
      return <PhotoExperienceScene />;
    case 'scrapbook':
      return <InteractiveScrapbookScene />;
    case 'love-letter':
      return <LoveLetterScene />;
    // Phase 03
    case 'cupids-dream':
      return <CupidsDreamScene />;
    case 'sakura-garden':
      return <SakuraGardenScene />;
    case 'birthday-celebration':
      return <BirthdayCelebrationScene />;
    case 'birthday-wish':
      return <BirthdayWishScene />;
    case 'music-box':
      return <MusicBoxScene />;
    case 'love-meter':
      return <LoveMeterScene />;
    case 'reasons-jar':
      return <ReasonsJarScene />;
    case 'secret-art-atelier':
      return <SecretArtistAtelierScene />;
    case 'treasure-box':
      return <TreasureBoxScene />;
    // Phase 04
    case 'gift-gateway':
      return <GiftGatewayScene />;
    case 'gift-reveal':
      return <IndividualGiftRevealScene />;
    case 'gift-collection':
      return <GiftCollectionScene />;
    case 'final-letter':
      return <FinalBirthdayLetterScene />;
    case 'grand-finale':
      return <GrandFinaleScene />;
    default:
      return <UpcomingChapterNotice />;
  }
}

export function App() {
  return (
    <ExperienceProvider>
      <AtelierShell>
        <ActiveScene />
      </AtelierShell>
    </ExperienceProvider>
  );
}

export default App;
