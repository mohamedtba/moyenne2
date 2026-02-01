function charge(name) {
  $("#inp" + name).val(localStorage.getItem(name));
}

let modules = [
   {
    id: 1,
    name: "القانون الجنائي العام",
    coef: 2,
    type: 2,
  },
   {
    id: 2,
    name: "القانون المدني 1",
    coef: 2,
    type: 2,
  },
    {
    id: 3,
    name: "تقنية البحث العلمي",
    coef: 1,
    type: 2,
  },
  
  {
    id: 4,
    name: "القانون الاداري 1",
    coef: 1,
    type: 2,
  },
  {
    id: 5,
    name: "القانون التجاري",
    coef: 1,
    type: 1,
  },
  {
    id: 6,
    name: "القانون الدولي العام",
    coef: 2,
    type: 1,
  },
 
  {
    id: 7,
    name: "اللغة الانجليزية",
    coef: 1,
    type: 1,
  }
];
let haveTd = modules.filter((mdl) => mdl.type == 2);
let onlyExam = modules.filter((mdl) => mdl.type == 1);

let text1 = haveTd
  .map(
    (mdl) => `
    <tr>
    <td>${mdl.name}</td>
        <td>${mdl.coef}</td>
        <td>
            <input type="number" placeholder="TD" data-id=${mdl.id} id="inptd${mdl.id}">
            <input type="number" placeholder="EXAM" data-id=${mdl.id} id="inpexam${mdl.id}">
        </td>
        <td id=moy${mdl.id}></td>
        </tr>
    `,
  )
  .join("");

$("#demo").html(text1);

let text2 = onlyExam
  .map(
    (mdl) => `
    <tr>
    <td>${mdl.name}</td>
        <td>${mdl.coef}</td>
        <td>
            <input type="number" placeholder="EXAM" data-id=${mdl.id} id="inpexam${mdl.id}">
        </td>
        <td id=moy${mdl.id}></td>
        </tr>
    `,
  )
  .join("");
$("#demo").append(text2);
function check(num, id) {
  if (isNaN(num)) {
    num = 0;
  } else {
    if (num > 20) {
      $("#" + id).css("color", "red");
      $("#" + id).css("font-weight", "bolder");
      num = 0;
      $("#" + id).val(0);
    } else {
      $("#" + id).css("color", "black");
      $("#" + id).css("font-weight", "lighter");
    }
  }
  return num;
}
if (localStorage.getItem("clicked") != null) {
  charge("td1");
  charge("td2");
  charge("td3");
  charge("td4");
  charge("exam1");
  charge("exam2");
  charge("exam3");
  charge("exam4");
  charge("exam5");
  charge("exam6");
  charge("exam7");
  $("button").trigger("click");
}
$("button").click(function () {
  localStorage.setItem("clicked", "true");
  let td1 = parseFloat($("#inptd1").val());
  td1 = check(td1, "inptd1");
  localStorage.setItem("td1", td1);
  let td2 = parseFloat($("#inptd2").val());
  td2 = check(td2, "inptd2");
  localStorage.setItem("td2", td2);
  let td3 = parseFloat($("#inptd3").val());
  td3 = check(td3, "inptd3");
  localStorage.setItem("td3", td3);
  let td4 = parseFloat($("#inptd4").val());
  td4 = check(td4, "inptd4");
  localStorage.setItem("td4", td4);
  let exam1 = parseFloat($("#inpexam1").val());
  exam1 = check(exam1, "inpexam1");
  localStorage.setItem("exam1", exam1);
  let exam2 = parseFloat($("#inpexam2").val());
  exam2 = check(exam2, "inpexam2");
  localStorage.setItem("exam2", exam2);
  let exam3 = parseFloat($("#inpexam3").val());
  exam3 = check(exam3, "inpexam3");
  localStorage.setItem("exam3", exam3);
  let exam4 = parseFloat($("#inpexam4").val());
  exam4 = check(exam4, "inpexam4");
  localStorage.setItem("exam4", exam4);
  let exam5 = parseFloat($("#inpexam5").val());
  exam5 = check(exam5, "inpexam5");
  localStorage.setItem("exam5", exam5);
  let exam6 = parseFloat($("#inpexam6").val());
  exam6 = check(exam6, "inpexam6");
  localStorage.setItem("exam6", exam6);
  let exam7 = parseFloat($("#inpexam7").val());
  exam7 = check(exam7, "inpexam7");
  localStorage.setItem("exam7", exam7);
  

  let arr = [
    { td: td1, exam: exam1 },
    { td: td2, exam: exam2 },
    { td: td3, exam: exam3 },
    { td: td4, exam: exam4 },
    exam5,
    exam6,
    exam7
  ];
  let moyennes = [];
  for (let i = 0; i < arr.length; i++) {
    if (i == 0 || i == 1 || i == 2||i==3) {
      let moy = arr[i].td * 0.4 + arr[i].exam * 0.6;
      moyennes.push(moy);
    } else {
      moyennes.push(arr[i]);
    }
  }
  console.log(moyennes);
  for (let i = 0; i < moyennes.length; i++) {
    let indexId = i + 1;
    $("#moy" + indexId).text(moyennes[i].toFixed(2));
  }
  let coef = modules.map((mdl) => mdl.coef);
  let s = 0;
  for (let i = 0; i < coef.length; i++) {
    s += moyennes[i] * coef[i];
  }
  s = s / 10;
  s = s.toFixed(2);
  if (s >= 10) {
    $("#total").css("color", "green");
    $("#total").css("background-color", "rgb(5, 250, 5)");
  } else {
    $("#total").css("color", "rgb(130, 5, 5)");
    $("#total").css("background-color", "red");
  }
  $("#total").text(s);
});

if (localStorage.getItem("clicked") != null) {
  charge("td1");
  charge("td2");
  charge("td3");
  charge("exam1");
  charge("exam2");
  charge("exam3");
  charge("exam4");
  charge("exam5");
  charge("exam6");
  charge("exam7");
  $("button").trigger("click");
}
