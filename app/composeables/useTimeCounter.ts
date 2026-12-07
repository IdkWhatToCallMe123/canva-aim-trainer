export function useTimeCounter(
    opt?: {
        startAt?: number;
        countDown?: boolean;
        interval?: number;
        onUpdate?: (t: number) => void;
    },
) {
    const time = ref(opt?.startAt ?? 0);
    let interval = 0;
    function reset() {
        time.value = 0;
    }
    function stop() {
        clearInterval(interval);
    }
    function start() {
        interval = setInterval(() => {
            if (opt?.countDown === true) {
                time.value--;
            } else {
                time.value++;
            }
            if (opt?.onUpdate) {
                opt?.onUpdate(time.value);
            }
        }, opt?.interval ?? 1);
    }
    return { time, reset, stop, start };
}
