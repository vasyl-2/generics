
class Animal {
    genus!: string;
}

class Cat {  // extends Animal
    genus!: string;
    clawSize!: number;
}


type Bivariant<V> = {
    process(v: V): void;  // method , not function !!
}

function bivariance(
    biW: Bivariant<Animal>,
    biN: Bivariant<Cat>
) {
    biW = biN;
    biN = biW;
}

const animal = new Animal();
const cat = new Cat();

const objAnimal: Bivariant<Animal> = {
    process: ({}) => console.log()
}

const objCat: Bivariant<Animal> = {
    process: (animal) => console.log()
}

bivariance(objAnimal, objCat);

