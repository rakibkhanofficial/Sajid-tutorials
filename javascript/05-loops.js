// for loop
for (let i = 0; i < 5; i++) {
    console.log(i);  // 0,1,2,3,4
}

// while loop
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}

// for...of (arrays)
let colors = ["red", "green", "blue"];
for (let color of colors) {
    console.log(color);
}

// for...in (objects)
let car = { brand: "Toyota", year: 2020 };
for (let key in car) {
    console.log(`${key}: ${car[key]}`);
}

// break and continue
for (let i = 0; i < 10; i++) {
    if (i === 5) break;     // stops at 5
    if (i === 3) continue;  // skips 3
    console.log(i);         // 0,1,2,4
}