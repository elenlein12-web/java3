//2.1
let str1 = "Java";
let str2 = "Script";
console.log(str1 + str2);

//2.2
let str11 = "და";
let str21 = "იყო";
let str31 = "არა";
let str41 = "რა";
let txt = str21 + str11 + str31 + str21 + str41;

//2.3
let word = "გიორგი";
console.log(word.slice(0, 1));

//2.4
let text = "პარიზი საფრანგეთის დედაქალაქია";
console.log(text.slice(29, 30));
//2.5
let capital = "ხპარიზი";
console.log(capital.replace("ხ", ""));
//2.6
let name = "ელენე";
prompt(`Hello ${name}!, how are you?`);
//2.7
let person = prompt("გთხოვთ შეიყვანოთ თქვენი სხელი:", "");
alert(`Hello, ${person}, hope you are doing well! `);
//2.8
let firstName = "Natali";
let lastName = "Aduashvili";
alert(`დღევანდელი კონკურსის გამარჯვებულია ${firstName} ${lastName}`);
//2.9
let str = "თბილისი საქართველოს დედაქალაქია";
console.log(str.startsWith("ამსტერდამ"));
console.log(str.startsWith("თბილისი"));
//2.10
let year = 1;
let month = 12;
let myStudyPeriod =
  "მე it Step აკადემიაში პროგრამირება უნდა ვისწავლო xxx თვის განმავლობაში";
console.log(myStudyPeriod.replace("xxx", `${month}`));
//2.11
let strr = 'პარიზი საქართველოს დედაქალაქია';
console.log(strr.replace("პარიზი", 'თბილისი'));
//2.12
let products1 = 'შოკოლადი, ბანანი, ლიმონათი, ვაშლი';
let products2 = ['შოკოლადი, ბანანი, ლიმონათი, ვაშლი'];
2.13
let String = "Hello world, this is string";
console.log(String.substr(0, 5));
console.log(String.substring(0, 7));
console.log(String.slice(26, 27));
//2.14 ?