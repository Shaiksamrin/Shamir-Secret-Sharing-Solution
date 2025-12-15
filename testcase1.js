const fs = require('fs');

function decodeValue(base, value) {
    return BigInt(parseInt(value, parseInt(base)));
}

function lagrangeInterpolation(points) {
    let result = 0n;
    
    for (let i = 0; i < points.length; i++) {
        let xi = BigInt(points[i].x);
        let yi = points[i].y;
        
        let li = 1n;
        for (let j = 0; j < points.length; j++) {
            if (i !== j) {
                let xj = BigInt(points[j].x);
                li = li * (-xj) / (xi - xj);
            }
        }
        
        result += yi * li;
    }
    
    return result;
}

function solveSecret(testCase) {
    const data = JSON.parse(testCase);
    const n = data.keys.n;
    const k = data.keys.k;
    
    console.log(`n = ${n}, k = ${k}`);
    console.log(`Polynomial degree: ${k - 1}`);
    
    
    const points = [];
    for (let i = 1; i <= n; i++) {
        if (data[i]) {
            const x = i;
            const y = decodeValue(data[i].base, data[i].value);
            points.push({ x, y });
            console.log(`Point ${i}: (${x}, ${y})`);
        }
    }
    

    const selectedPoints = points.slice(0, k);
    const secret = lagrangeInterpolation(selectedPoints);
    
    console.log(`\nSecret (constant term): ${secret}`);
    return secret;
}

// Test Case 1
const testCase1 = `{
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": {
        "base": "10",
        "value": "4"
    },
    "2": {
        "base": "2",
        "value": "111"
    },
    "3": {
        "base": "10",
        "value": "12"
    },
    "6": {
        "base": "4",
        "value": "213"
    }
}`;

console.log("=== Test Case 1 ===");
solveSecret(testCase1);