
function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    for (let i = 2; i < num; i++) {

        if (num % i === 0) {
            return false;
        }
    }

    return true;
}
for (let num = 1; num <= 100; num++) {

    if (isPrime(num)) {
        console.log(num);
    }
}
