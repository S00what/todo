
let myNames: boolean = false
let myAges: number = 651

let info: string | number = 17 + ' Декабря '

let words: (string | number)[] = ['Картошка', 'Лук', 'Помидоры', 156];

let tuple: [string, boolean, string, number, boolean] =
    ['21312', myNames, 'Привет', 51, false];



// type interface


// Типы и интерфейсы
interface User {
    name: string
    age: number,
    city: string
    tel: string | number
    zp: number
    children: boolean
}

interface User {
    work: 'Сварщик'
    email?: string
    title: Title
}

type Product = {
    title: string
    price: number
    count: number
    loading: Loading
}

type Title = string | number


type Loading = 'fullfiled' | 'pending' | 'rejected'


// End Типы и интерфейсы


// Сами обьект от типов

const phone: Product = {
    count: 2,
    price: 1200,
    title: 'iphone',
    loading: 'fullfiled'
}



// const user: User = {
//     age: 25,
//     children: true,
//     city: 'Ташкент',
//     name: 'Петька',
//     tel: '+99899874512',
//     zp: 0,
//     work: 'Сварщик'
// }


function func(a: number, b: boolean) {
    console.log(a);
    console.log(b);
}

console.log(func(891, true));



