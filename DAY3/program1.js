// console.log('hello world');
// // datatypes=let,var,char
// let a=100;
// let b=100.0009;
// let c="varshith"
// console.log(a);
// console.log(typeof(a))
// let a=100;
// let b=200;
// c=a+b;
// console.log(c);
// {
//     var a=100;
// }
// console.log(a);
// let age=21;
// if(age>18){
//     console.log("you are eligible to vote")
// }
// else{
//     console.log("not eligible to vote")
// }
// let marks=50;
// if(marks<=100&&marks>90){
//     console.log("outstanding")
// }
// else if(marks<=90&&marks>80){
//     console.log("A+")
// }
// else if(marks<=80&&marks>70){
//     console.log("A")
// }
// else if(marks<=70&&marks>60){
//     console.log("B+")
// }
// else if(marks<=60&&marks>50){
//     console.log("B")
// }
// else if(marks<=50&&marks>40){
//     console.log("c")
// }
// else if(marks<40){
//     console.log("fail")
// }
// function sayHello(a){
//     console.log("hello world "+a)
// }
// sayHello("varshith")
// function add(a,b){
//     c=a+b;
//     console.log(c)
// }
// add(1,2)
// function factorial(n){

// }
// kms to miles ,kgs to pounds,degrees to farehnheit
// let kms=100;
// miles=kms*0.621371;
// console.log(miles)
//-----------bmi calulation-----------------------------------------------------------------------------------
function bmi(height,weight){
    bmi=weight/height**2;
if(bmi<18.5){
    console.log("underweight")
}
else if(bmi<=25&&bmi>=18.5){
    console.log(" normal weight")
}
else if(bmi<=29.9&&bmi>25){
    console.log("over weight")
}
else{
    console.log("obese")
}
}
bmi(1.66,56)
//---------------------electricity bill----------------------------------------------------------------------------------------
function powerBill(units){
    if(units<=200){
        console.log("bill= "+"free")}
    else if(units<=300&&units>200){
        bill=units*5;
       console.log("bill= "+bill)}
    else if(units<=400&&units>300){
        bill=units*10;
        console.log("bill= "+bill)}
    else{
        bill=units*12;
        console.log("bill = "+bill);
    }
}
powerBill(150)
//------------------conersion of units--------------------------------------------------------------------------------------
//-------------------kms to miles----------------------------------------------------
kms=100
miles=kms*0.621371;
console.log("km in miles"+miles)
//-------------------kgs to pounds--------------------------------------------------
kgs=50
pounds=2.20462*kgs
console.log("kg in pounds "+pounds)
//-------------------degrees to fahrenheit-----------------------------------------
c=35
F=((9*c)/5)+32
console.log("celsius to fahrenheit"+F)