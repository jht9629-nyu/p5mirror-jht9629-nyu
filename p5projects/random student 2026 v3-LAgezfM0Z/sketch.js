// https://editor.p5js.org/jht9629-nyu/sketches/LAgezfM0Z
// random student 2026 v3
let students;
let studentIndex;
function setup() {
  createCanvas(windowWidth, windowHeight - 60);
  setup_students();
  // shuffle(students, true);
  create_button("next", nextStudent);
  //   let btn = createButton("next");
  //   btn.mousePressed(nextStudent);
  //   btn.style("font-size:28px");
  create_button("previous", previousStudent);
  create_button("changeColor", changeColor);
  create_button("toggle ✔️", toggleChecked);
}
function draw() {
  background(220);
  let txSize = 60;
  textSize(txSize);
  let stu = students[studentIndex];
  let txt = '[' + studentIndex + '] ' + stu.name;
  if (stu.checked) {
    txt = "✔️" + txt;
  }
  fill(stu.color);
  let x = width * 0.1
  let y = height * 0.5
  rect(x, y-txSize, width * 0.8, txSize*2);
  fill(0);
  text(txt, x, y);
}
function create_button(btnName, pressedFunc) {
    let btn = createButton(btnName);
    btn.mousePressed(pressedFunc);
    btn.style("font-size:28px");
}
function toggleChecked() {
  let stu = students[studentIndex];
  if (typeof stu.checked == "undefined") {
    stu.checked = false;
  }
  stu.checked = !stu.checked;
}
function changeColor() {
  let stu = students[studentIndex];
  stu.color = randomColor();
}
function randomColor() {
  return color(random(255), random(255), random(255));
}
function previousStudent() {
  let n = students.length;
  studentIndex = (studentIndex - 1 + n) % n;
  console.log("student number", studentIndex);
}
function nextStudent() {
  // studentIndex = random(students);
  studentIndex = (studentIndex + 1) % students.length;
  console.log("student number", studentIndex);
}
function setup_students() {
  studentIndex = 0;
  students = [
    { name: "00-JHT", color: randomColor() },
    { name: "01-Angela", color: randomColor() },
    { name: "02-Fiona", color: randomColor() },
    { name: "03-Kim", color: randomColor() },
    { name: "04-Cora", color: randomColor() },
    { name: "05-Yijie", color: randomColor() },
    { name: "06-Leo", color: randomColor() },
    { name: "07-Forward", color: randomColor() },
    { name: "08-Wangshu", color: randomColor() },
    { name: "09-Qitong", color: randomColor() },
    { name: "10-Jerry", color: randomColor() },
    { name: "11-Yna", color: randomColor() },
  ];
}

// text(str, x, y, [maxWidth], [maxHeight])

// https://editor.p5js.org/jht9629-nyu/sketches/QS31TLmOi
// random 1 or 13

// https://editor.p5js.org/jht9629-nyu/sketches/D71gHB2X6
// random 1 of 13 names

// https://editor.p5js.org/jht9629-nyu/sketches/PFolm23Rc
// random 1 of 13 names norepeat

// https://editor.p5js.org/jht9629-nyu/sketches/DB-crS54Z
// random student 2025

// https://editor.p5js.org/jht9629-nyu/sketches/vdo1kdgAn
// random student 2025 v2
