'use client';

import { useState, useEffect } from 'react';

const calculateTimeLeft = () => {
    const now = new Date();
    // Set the end date to 3 days from the first render
    const endDate = new Date(new Date().setDate(now.getDate() + 3));

    const difference = +endDate - +new Date();
    let timeLeft: { [key: string]: number } = {};

    if (difference > 0) {
        timeLeft = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };
    }

    return timeLeft;
};

export default function FlashSaleTimer() {
    const [timeLeft, setTimeLeft] = useState<{ [key: string]: number } | null>(null);

    useEffect(() => {
        // Set initial time left on client-side to avoid hydration mismatch
        setTimeLeft(calculateTimeLeft());

        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearTimeout(timer);
    });

    if (timeLeft === null) {
        return (
            <div className="flex items-center gap-2 font-mono text-lg font-semibold">
                <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch] text-center">--</div>
                <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch] text-center">--</div>
                <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch] text-center">--</div>
                <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch] text-center">--</div>
            </div>
        );
    }
    
    const timerComponents: JSX.Element[] = [];

    Object.keys(timeLeft).forEach((interval) => {
        if (!timeLeft[interval] && timeLeft[interval] !== 0) {
            return;
        }

        timerComponents.push(
            <div key={interval} className="text-center">
                <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch]">
                    {String(timeLeft[interval]).padStart(2, '0')}
                </div>
                 <span className="text-xs text-muted-foreground">{interval.toUpperCase()}</span>
            </div>
        );
    });

    return (
        <div className="flex items-start gap-3 font-mono text-lg font-semibold">
            {timerComponents.length ? timerComponents : <span>Time's up!</span>}
        </div>
    );
}
