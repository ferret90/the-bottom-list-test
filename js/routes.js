import List from './pages/List.js';
import ChallengeList from './pages/challengelist.js';
import Leaderboard from './pages/Leaderboard.js';
import Roulette from './pages/Roulette.js';
import Submit from './pages/Submit.js';

export default [
    { path: '/', component: List },
    { path: '/challengelist', component: ChallengeList },
    { path: '/leaderboard', component: Leaderboard },
    { path: '/roulette', component: Roulette },
    { path: '/submit', component: Submit },
];
