// Algorithme SommeDistincte en JavaScript

function sommeDistincte(A, B) {
    let C = [];
    let D = [];
    let s1 = 0, s2 = 0;

    // Vérification des éléments de A
    for (let i = 0; i < A.length; i++) {
        let found = false;
        for (let j = 0; j < B.length; j++) {
            if (A[i] === B[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            C.push(A[i]);
        }
    }

    // Vérification des éléments de B
    for (let i = 0; i < B.length; i++) {
        let found = false;
        for (let j = 0; j < A.length; j++) {
            if (B[i] === A[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            D.push(B[i]);
        }
    }

    // Somme des éléments distincts
    for (let i = 0; i < C.length; i++) {
        s1 += C[i];
    }
    for (let i = 0; i < D.length; i++) {
        s2 += D[i];
    }

    let somme = s1 + s2;
    console.log("La somme des éléments distincts de deux tableaux est :", somme);
    return somme;
}


// Test SommeDistincte
let F = [3, 1, 7, 9];
let G = [2, 4, 1, 9, 3];
let somme = sommeDistincte(F, G);
printResult (sommeDistincte(F, G));
//printResult(`SommeDistincte avec F=[${F}] et G=[${G}] → ${somme}`);

// Procédure dotProduct
function dotProduct(v1, v2) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

// Algorithme OrthogonalitéProcédure
function orthogonalite(v1, v2) {
    let ps = dotProduct(v1, v2);
    if (ps === 0) {
        console.log("Les vecteurs sont orthogonaux");
    } else {
        console.log("Les vecteurs ne sont pas orthogonaux");
    }
}

// Test Orthogonalité
let v1 = [1, 2, -1];
let v2 = [2, -1, 0];
let resultatOrtho = orthogonalite(v1, v2);
printResult(`Orthogonalité avec v1=[${v1}] et v2=[${v2}] → ${resultatOrtho}`);
