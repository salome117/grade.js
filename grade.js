// grade.js - grade for a score from 0 to 100

const grade = 91;

let letter;

if (grade >= 91) {
  letter = "A";
} else if (grade >= 81) {
  letter = "B";
} else if (grade >= 71) {
  letter = "C";
} else if (grade >= 61) {
  letter = "D";
} else if (grade >= 51) {
  letter = "E";
} else {
  letter = "F";
}


const result = grade >= 51 ? "passed" : "not passed";

console.log ("Score:", grade)
console.log("Grade:", letter);
console.log("Result:", result);

let comment;

switch (letter) {
  case "A":
   comment = "Excellent!";
    break;
  case "B":
    comment = "Very good!";
    break;
  case "c":
    commentmment = "Good job!";
    break;
  case "D":
   comment = "Not bad";
    break;
  case "E":
   comment = "You passed";
    break;
  case "F":
    comment = "You failed";
    break;
  default:
   comment = "Invalid grade";
}

console.log ("Comment:", comment)