// if statement. Syntax => if(boolean_value){ code to be executed }
let age = 87
const height = 148

const oldEnough = age >= 18
const oldEnoughToDrive = age >= 16
const areTallEnough = height > 150
 
// if you are oldEnough and areTallEnough => ride the slide
const eligible = oldEnough && areTallEnough
// console.log("Can you ride this slide? ", eligible)

// if(eligible){
//     console.log("Welcome to the death slide")
// } else {
//     console.log("Failed")
// }

// if you are oldEnough or areTallEnough => The big swing is yours
// const eligibleToSwing = oldEnough || areTallEnough
// console.log("The giant swing ready for you? ", eligibleToSwing)

// if(oldEnough){
//    console.log("You are ready to apply for your National ID") 
// } else {
//     console.log("You have more years to go before you get an ID")
// }




// if(oldEnough && age < 80){
//     console.log("Get a NID")
// } else if(oldEnoughToDrive && age < 80){
//     console.log("At least you can drive")
// } else if(age >= 80) {
//     // Question: At what scenario will line 20 execute?
//     console.log("You can only drive personal vehicles")
// } else {
//     console.log("You cannot operate heavy machinery")
// }

// syntax => switch(value){
//   case option1:
//         code for option 1
//          break;
//
//   default:
//      code if none of the options pass
// }

// let science = "chemistRy"

// switch(science){
//     case "Chemistry":
//         console.log("You and test tubes are ready")
//         break;

//     case "chemistry":
//         console.log("You and test tubes are ready")
//         break;

//     case "chemistrY":
//         console.log("You and test tubes are ready")
//         break;

//     case "Biology":
//         console.log("The nature living things. Hurrah")
//         break

//     case "Physics":
//         console.log("The movement of the universe")
//         break

//     default:
//        console.log("That is not a science") 
// }

// TASK: Log Hello World * 50

// Syntax => while(boolean_evaluation){ task }

let count = 1

while(count <= 50){
    const modulo = count % 2
    if(modulo !== 0){
        console.log("Hello World ", count)
    }
    count = count + 1
}


let count2 = 1

while(count2 <= 50){
    console.log("Hello World ", count2)    
    count2 = count2 + 2
}

// TODO: Print Hello World for only even numbers. Hint => Use modulus %

// continue

// Syntax => for(initialize iterator; continue condition; iterator modifier expression){ code }

for(let i = 1; i <= 50; i = i + 2){
    console.log("For Hello, ", i)
}

