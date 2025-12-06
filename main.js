// Chapter No 06
//1
// var a = 10;
// document.write('Result: <br>')
// document.write('The value of a is ' + a + '<br><br>')

// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + (a) + "<br><br>");

// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + (a) + "<br><br>");

// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + (a) + "<br><br>");

// document.write("Now the value of a-- is: " + (a)-- + "<br>");
// document.write("Now the value of a is: " + (a) + "<br>");

//2
// var a = 2, b = 1;
// var Result = --a - --b + ++b + b--;
//       1  -  0  +  1   +  1
// document.write(Result)
// a = 1
// b = 0
// result = 3

//3
// var userName = prompt('Enter Your Name: ')
// alert('Welcome ' + ' '  + userName + '!')

//5
// var num = prompt('Enter a number for multiplication table:');
// num = num || 5;
// document.write('<h2>Multiplication Table of ' + num + '</h2>');
// for(var i = 1; i <= 10; i++){
// document.write(num + 'x' + i + '=' + (num * i) + '<br>');
// }

//6
// var subject1 = prompt("Enter name of first subject:");
// var subject2 = prompt("Enter name of second subject:");
// var subject3 = prompt("Enter name of third subject:");

// var totalMarksPerSubject = 100;

// var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");
// var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
// var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

// var totalObtained = marks1 + marks2 + marks3;
// var totalMarks = totalMarksPerSubject * 3;
// var percentage = (totalObtained / totalMarks) * 100;

// document.write("<h2>Marksheet</h2>");
// document.write("<table border='1' cellpadding='5' cellspacing='0'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
// document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks1 + "</td></tr>");
// document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks2 + "</td></tr>");
// document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks3 + "</td></tr>");
// document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th></tr>");
// document.write("<tr><th colspan='2'>Percentage</th><th>" + percentage.toFixed(2) + "%</th></tr>");
// document.write("</table>");
