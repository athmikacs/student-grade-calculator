
function calculateGrade() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("mark1").value);
    let m2 = Number(document.getElementById("mark2").value);
    let m3 = Number(document.getElementById("mark3").value);
    let m4 = Number(document.getElementById("mark4").value);
    let m5 = Number(document.getElementById("mark5").value);

    let total = m1 + m2 + m3 + m4 + m5;

    let percentage = total / 5;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "Fail";
    }

    document.getElementById("result").innerHTML =
        "Student: " + name +
        "<br>Total: " + total + "/500" +
        "<br>Percentage: " + percentage + "%" +
        "<br>Grade: " + grade;
}
