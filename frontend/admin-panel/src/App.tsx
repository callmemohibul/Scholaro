import React from 'react';
import { Providers } from './app/providers';
import { AppRouter } from './app/router';
import { ToastProvider, ToastViewport } from './components/ui/toast';
import './styles/globals.css';

function App() {
    return (
        <ToastProvider>
            <Providers>
                <AppRouter />
                <ToastViewport />
            </Providers>
        </ToastProvider>
    );
}

export default App;
