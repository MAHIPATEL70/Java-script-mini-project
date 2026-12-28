const GamerName = prompt("Enter your name :");
const luckyNum = [10, 9, 7, 5, 2];
const playNum = Math.floor(Math.random()*11);

console.log("Juwadi Name :", GamerName);
console.log("You num is :",playNum);

if(playNum === luckyNum[0]){
    console.log("You win MacBook");
}

else if(playNum === luckyNum[1]){
    console.log("150 rupiya dega !");
}

else if(playNum === luckyNum[2]){
    console.log("you win 1000 rupay");
}

else if(playNum === luckyNum[3]){
    console.log("you win 10 rupay");
}

else if(playNum === luckyNum[4]){
    console.log("You loss");
}