// Greater number
function greaterNum(num1, num2){
    if(num1 > num2) {
        return num1;
    } else {
        return num2;
    }
}
console.log("the greater number of 5 and 10 is" + greaterNum(5,10))
console.log("the greater number of 20 and 8 is" + greaterNum(20,8))

// the World translator
function helloWorld(language){
    if(language==="es"){
        return "hola, Mundo";
    } else if (language==="de"){
        return "hallo, welt";
    } else if (language==="fr"){
        return "bonjour, Mounde";
    } else {
        return "hello, world"
    }
}
console.log(helloWorld("es"));
console.log(helloWorld("de"));
console.log(helloWorld("fr"));
console.log(helloWorld("en"));

// the grade assigner
function assignGrade(score){
    if (score>=90){
        return "A";
    } else if (score>=80){
        return "B";
    } else if (score>=70){
        return "C";
    } else if (score>=60){
        return "D";
    } else {
        return "F"
    }
}
console.log(assignGrade(95))
console.log(assignGrade(85))
console.log(assignGrade(72))
console.log(assignGrade(55))

// the pluralizer
function pluralize(noun, number){
    if (number ===1){
        return number + "" + noun;
    } else {
        return number + "" + noun +  "s";
    }
}

console.log(pluralize("cat", 5))
console.log(pluralize("dog", 1))
console.log(pluralize("car", 2))

// special plural words
function pluralize(noun, number){
    if (number ===1){
        return number + "" + noun;
    }
    if (noun ==="sheep"){
        return number + "sheep";
    }
    if (noun === "goose"){
        return number + "geese";
    }
    return number + " " + "s"
}

console.log(pluralize("cat", 5))
console.log(pluralize("dog", 1))
console.log(pluralize("sheep", 4))
console.log(pluralize("goose",3))
