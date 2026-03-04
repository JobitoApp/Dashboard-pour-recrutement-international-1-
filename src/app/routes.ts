import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { TalentSearch } from './components/TalentSearch';
import { TalentProfile } from './components/TalentProfile';
import { Shortlists } from './components/Shortlists';
import { Credits } from './components/Credits';
import { Unlocks } from './components/Unlocks';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: 'explorer',
        Component: TalentSearch,
      },
      {
        path: 'talent/:id',
        Component: TalentProfile,
      },
      {
        path: 'shortlists',
        Component: Shortlists,
      },
      {
        path: 'credits',
        Component: Credits,
      },
      {
        path: 'unlocks',
        Component: Unlocks,
      },
      {
        path: 'billing',
        Component: Credits, // Placeholder
      },
      {
        path: 'settings',
        Component: Shortlists, // Placeholder
      },
      {
        path: 'support',
        Component: Shortlists, // Placeholder
      },
    ],
  },
]);
