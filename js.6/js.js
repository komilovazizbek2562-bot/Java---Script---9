//Primetiv = oddiy malumot turi
// let a = 10
// b = a
// b = b +12
// console.log(a);
// console.log(b);



// Yuzaki clonlash
// Chuqur clonlash


// objekt === komleks malumot turi



// const person = {
//     firstname : "Asad",
//     age : 32,
//     hobbies : {
//         sport : 'Football',
//         music : 'retro'
//     }
// }

// const clonPerson = person
// clonPerson.firstname = 'Kamol'
// clonPerson.age = 30



// console.log(person);
// console.log(clonPerson);

// 1 - usuli Iteratsiya



// const copyObject = (obj) => {
//     const newObject = {}
    
    
//     for (let key in obj){
//         newObject[key] = obj[key]
//     }

//     return newObject
// }
// const clonPerson = copyObject(person)


// clonPerson.firstname = 'Kamol'
// clonPerson.age = 44


// console.log(person);
// console.log(clonPerson);

//2 -  assign()
// const clonPerson = Object.assign({lastname : 'Qohorov', person})
// clonPerson.firstname = 'Kamol'
// clonPerson.age = 30

// console.log(person);
// console.log(clonPerson);

//3 - usuli Spread aperetori ...
// const clonPerson = {...person}

// clonPerson.firstname = 'Aziz'
// clonPerson.age = 17


// console.log(person);
// console.log(clonPerson);


// Array clonlash
// 1 - usuli Slise metodi

// const cars = ['BMW', 'KIA', 'Chevralat']
// 2 - usuli Spread aperatori

// const clonArray = [...cars]
// // cars[0] 'Mers'  //Error
// // const clonArray = cars.slice()

// clonArray.push('Suzuki')
// clonArray[0] = 'AUDI'
// console.log(cars);
// console.log(clonArray);



// const namber = {
//     moni : "pepsi",
//     narx : 12.000,
//     litr : 1.5
// }

// const  = {...Продукт}

// клонПродукт.Название = "Кока кола"
// клонПродукт.Цена = 20.000

// console.log(Продукт);
// console.log(клонПродукт);