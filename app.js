alert(
  "Total Marks of All Papers:\n\n" +
    "English: 100\n" +
    "Urdu: 100\n" +
    "Math: 50\n" +
    "Islamiyat: 50\n" +
    "Biology: 100\n" +
    "Computer: 100\n\n" +
    "Grand Total: 500",
);

var studentName = prompt("Enter your Good name :)", "Lucas");
var english = Number(prompt("Enter your English Marks :)"));
var urdu = Number(prompt("Enter your Urdu Marks :)"));
var math = Number(prompt("Enter your Math Marks :)"));
var islam = Number(prompt("Enter your Islamiyat Marks :)"));
var biology = Number(prompt("Enter your Biology Marks :)"));
var computer = Number(prompt("Enter your Computer Marks :)"));

var totalMarks = 500;
var obtainedMarks = english + urdu + math + islam + biology + computer;

var grade;

var percentage = ((obtainedMarks / totalMarks) * 100).toFixed(2);

if (percentage >= 80 && percentage <= 100) {
  grade = "A+";
} else if (percentage >= 70 && percentage < 80) {
  grade = "B";
} else if (percentage >= 60 && percentage < 70) {
  grade = "C";
} else if (percentage >= 50 && percentage < 60) {
  grade = "D";
} else if (percentage >= 40 && percentage < 50) {
  grade = "E";
} else if (percentage < 40 && percentage >= 0) {
  grade = "F";
}

if (grade == undefined) {
  document.write("Invalid Percentage :(");
} else {
  document.write(
    "<table border='2' cellspacing='0' cellpadding='8' style='margin: 0 auto; background-color: #f2f2f2; color: #222; border-collapse: collapse;'> <tr> <th colspan='4' style='background-color: #1e3a5f; color: white;'>Student Name: " +
      studentName +
      " </th> </tr> <tr> <th rowspan='2' style='background-color: #1e3a5f; color: white;'>S.No</th> <th rowspan='2' style='background-color: #1e3a5f; color: white;'>Subjects</th> <th colspan='2' style='background-color: #1e3a5f; color: white;'>Marks</th> </tr> <tr> <th style='background-color: #1e3a5f; color: white;'>Obtained Marks</th> <th style='background-color: #1e3a5f; color: white;'>Total Marks</th> </tr> <tr> <td>1</td> <td>English</td> <td>" +
      english +
      "</td> <td>100</td> </tr> <tr> <td>2</td> <td>Urdu</td> <td>" +
      urdu +
      "</td> <td>100</td> </tr> <tr> <td>3</td> <td>Math</td> <td>" +
      math +
      "</td> <td>50</td> </tr> <tr> <td>4</td> <td>Islamiyat</td> <td>" +
      islam +
      "</td> <td>50</td> </tr> <tr> <td>5</td> <td>Biology</td> <td>" +
      biology +
      "</td> <td>100</td> </tr> <tr> <td>6</td> <td>Computer</td> <td>" +
      computer +
      "</td> <td>100</td> </tr> <tr> <td colspan='4' style='height: 15px; border: none;'></td> </tr> <tr style='background-color: #dceaf7; font-weight: bold;'> <th colspan='2'>Grand Total</th> <td>" +
      obtainedMarks +
      "</td> <td>" +
      totalMarks +
      "</td> </tr> <tr style='background-color: #e8f5e9; font-weight: bold;'> <th colspan='2'>Grade</th> <td>" +
      grade +
      "</td> <td>" +
      percentage +
      "%</td> </tr> </table>",
  );
}
