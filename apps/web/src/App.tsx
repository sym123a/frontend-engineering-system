// import { useState } from 'react';
// import heroImg from './assets/hero.png';
// import reactLogo from './assets/react.svg';
// import viteLogo from '@/components/assets/vite.svg';
import './App.css';
import { AppTitle } from '@/components/AppTitle';

function App() {
    // const [count, setCount] = useState(0);
    return (
        <main>
            <AppTitle subTitle={'test'} />
            <p>Path alias is working.</p>
        </main>
    );
}

export default App;
    