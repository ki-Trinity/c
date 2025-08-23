'use client';

import { useState, useEffect } from 'react';

const calculateTimeLeft = () => {
    // Set the end date to 3 days from when the component first renders on the client
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);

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

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        // Cleanup the interval on component unmount
        return () => clearInterval(timer);
    }, []);

    // Display a placeholder while waiting for client-side hydration
    if (timeLeft === null) {
        return (
            <div className="flex items-start gap-3 font-mono text-lg font-semibold">
                 <div className="text-center">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch]">--</div>
                    <span className="text-xs text-muted-foreground">DAYS</span>
                </div>
                <div className="text-center">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch]">--</div>
                    <span className="text-xs text-muted-foreground">HOURS</span>
                </div>
                <div className="text-center">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch]">--</div>
                    <span className="text-xs text-muted-foreground">MINUTES</span>
                </div>
                <div className="text-center">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg min-w-[4ch]">--</div>
                    <span className="text-xs text-muted-foreground">SECONDS</span>
                </div>
            </div>
        );
    }
    
    const timerComponents: JSX.Element[] = [];

    Object.keys(timeLeft).forEach((interval) => {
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
