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

// Test Case 2
const testCase2 = `{
"keys": {
    "n": 10,
    "k": 7
  },
  "1": {
    "base": "6",
    "value": "13444211440455345511"
  },
  "2": {
    "base": "15",
    "value": "aed7015a346d635"
  },
  "3": {
    "base": "15",
    "value": "6aeeb69631c227c"
  },
  "4": {
    "base": "16",
    "value": "e1b5e05623d881f"
  },
  "5": {
    "base": "8",
    "value": "316034514573652620673"
  },
  "6": {
    "base": "3",
    "value": "2122212201122002221120200210011020220200"
  },
  "7": {
    "base": "3",
    "value": "20120221122211000100210021102001201112121"
  },
  "8": {
    "base": "6",
    "value": "20220554335330240002224253"
  },
  "9": {
    "base": "12",
    "value": "45153788322a1255483"
  },
  "10": {
    "base": "7",
    "value": "1101613130313526312514143"
  }
}`;

console.log("\n\n=== Test Case 2 ===");
solveSecret(testCase2);