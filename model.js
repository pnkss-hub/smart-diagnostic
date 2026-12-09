// À compléter avec une IA générative, selon les étapes du sujet.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].
function distance(a,b){
let sum = 0;
for (let i = 0; i < 10; i++) {
const diff = a[i] - b[i];
sum += diff * diff;
}
return Math.sqrt(sum);
}
function classify(samples,v,k,maxDistance){
if (!Array.isArray(samples) || samples.length < k) {
throw new Error('Nombre d’exemples insuffisant pour k voisins.');
}
const neighbors = samples
.map((sample) => ({
d: distance(sample.v, v),
label: sample.label
}))
.sort((x, y) => x.d - y.d)
.slice(0, k);
const votes = [0, 0, 0];
for (const neighbor of neighbors) {
if (neighbor.label === 0 || neighbor.label === 1 || neighbor.label === 2) {
votes[neighbor.label]++;
}
}
const d = neighbors[0].d;
let label = -1;
if (d <= maxDistance) {
const majorityThreshold = k / 2;
for (let i = 0; i < 3; i++) {
if (votes[i] > majorityThreshold) {
label = i;
break;
}
}
}
return { label, votes, d };
}
