class Animal {
    genus!: string;
}

class Cat {  // extends Animal
    genus!: string;
    clawSize!: number;
}

let cat = new Cat();
let animal = new Animal();


cat = animal;
animal = cat;

// V -position of returned value

type Covariant<V> = () => V;

// W- wide tye, N - narrow type

function covariance(
    covW: Covariant<Animal>,
    covN: Covariant<Cat>
) {
    covW = covN;
    covN = covW;
}