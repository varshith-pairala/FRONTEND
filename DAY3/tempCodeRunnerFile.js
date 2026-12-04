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