const { random, floor } = Math;

export function randomInt(max: number) {
    return floor(random() * max);
}

export function randomNumber(max: number) {
    return random() * max;
}
