import React from 'react';
import { AppLayout } from './components/AppLayout';
import { ToastContainer } from './components/ToastContainer';
import { EcoProvider, useEco } from './context/EcoContext';
import { AchievementsScreen } from './screens/AchievementsScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LeaderboardScreen } from './screens/LeaderboardScreen';
import { MissionsScreen } from './screens/MissionsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { ScannerScreen } from './screens/ScannerScreen';
import { StatisticsScreen } from './screens/StatisticsScreen';

function ScreenRouter() {
  const { activeScreen } = useEco();

  switch (activeScreen) {
    case 'home':
      return <HomeScreen />;
    case 'scanner':
      return <ScannerScreen />;
    case 'achievements':
      return <AchievementsScreen />;
    case 'leaderboard':
      return <LeaderboardScreen />;
    case 'statistics':
      return <StatisticsScreen />;
    case 'missions':
      return <MissionsScreen />;
    case 'rewards':
      return <RewardsScreen />;
    case 'profile':
      return <ProfileScreen />;
    default:
      return <HomeScreen />;
  }
}

export default function App() {
  return (
    <EcoProvider>
      <AppLayout>
        <ScreenRouter />
      </AppLayout>
      <ToastContainer />
    </EcoProvider>
  );
}
