'use client';

import { useEffect, useState } from 'react';
import ModuraLoader from './ModuraLoader';

const LOADER_KEY = 'modura-loader-shown';

export default function ModuraPageLoader({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        try {
            setLoading(sessionStorage.getItem(LOADER_KEY) !== 'true');
        } catch {
            // Storage may be disabled; never block the page.
        }
    }, []);

    const handleComplete = () => {
        try {
            sessionStorage.setItem(LOADER_KEY, 'true');
        } catch {
            // Storage is optional.
        }
        setLoading(false);
    };

    return (
        <>
            {loading && <ModuraLoader onComplete={handleComplete} />}
            <main>{children}</main>
        </>
    );
}
