type Contravariant<V> = (v: V) => void;

class Animal {
    genus!: string;
}

class Cat {  // extends Animal
    genus!: string;
    clawSize!: number;
}


function contravariance(
    contraW: Contravariant<Animal>,
    contraN: Contravariant<Cat>
) {
    contraW = contraN;
    contraN = contraW;
}
