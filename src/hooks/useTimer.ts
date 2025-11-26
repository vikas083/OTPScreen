import { useEffect, useState, useCallback } from 'react';


export const useTimer = (initial: number = 60) => {
const [timeLeft, setTimeLeft] = useState(initial);
const [active, setActive] = useState(false);


useEffect(() => {
let interval: NodeJS.Timeout | null = null;


if (active && timeLeft > 0) {
interval = setInterval(() => {
setTimeLeft((t) => t - 1);
}, 1000);
}


if (timeLeft === 0) {
setActive(false);
}


return () => interval && clearInterval(interval);
}, [active, timeLeft]);


const start = useCallback(() => {
setTimeLeft(initial);
setActive(true);
}, [initial]);


return { timeLeft, active, start };
};