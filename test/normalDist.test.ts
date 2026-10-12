import { normalDist } from "../src/lib/normalDist";

const n = 100;

const result = new Array(n);
for (let i = 0; i < n; i++) {
    result[i] = normalDist(0, 1, 0, 1);
}
console.table(result);

