// เชื่อมไฟล์ JavaScript เข้ากับ index
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

// เก็บชื่อตัวแปรชื่อตัวเอง วิชา และปีที่กำลังเรียน
const fullName = "ปนัดดา เฉยสอาด";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2;

// แสดงข้อความที่เก็บไว้ในตัวแปร
console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

// ฟังก์ชันเพื่อคำนวณเกรดจากคะแนน
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

// ทดสอบเรียกคะแนนจากฟังชั่น
console.log(getGrade(95)); // A
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F

// ทดสอบว่าเป็นไปตามเงื่อนไขไหม
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

// วนซ้ำแสดงรายชื่อวิชา
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}