"use strict";

// Task 2
console.log("== Task 2");

const member1 = {
  id: Symbol("member"),
  name: "Spider-Man",
  joinDate: "2026-07-23",
};

const member2 = {
  id: Symbol("member"),
  name: "Iron Man",
  joinDate: "2026-03-23",
};

const member3 = {
  id: Symbol("member"),
  name: "Thor",
  joinDate: "2026-07-23",
};

console.log(member1);
console.log(member2);
console.log(member3);

// Task 3
console.log("== Task 3");

const twin1 = {
  id: Symbol("twin"),
  name: "Marpha",
  joinDate: "2024-01-15",
};

const twin2 = {
  id: Symbol("twin"),
  name: "Marpha",
  joinDate: "2024-01-15",
};

console.log(twin1 === twin2); // false
console.log(twin1.id === twin2.id); // false !!!
console.log(twin1.name === twin2.name); // true
console.log(twin1.id.description === twin2.id.description); // true !!!

/*
	Чому Symbol різні, навіть якщо ім'я, дата і опис ("member") однакові?
	Тому що кожен виклик Symbol("member") створює новий унікальний символ.

	Кожен Symbol() створює абсолютно новий унікальний ідентифікатор, навіть якщо опис однаковий.
*/

// Task 4
// Task 4.1
console.log("== Task 4.1");

const s1 = Symbol("secret");
const s2 = Symbol(s1.description);
console.log(s1 === s2); // FALSE!

// Task 4.2
console.log("== Task 4.2");

const s11 = Symbol("id");
const s22 = Symbol("id");
console.log(s11 == s22); // FALSE!

// Task 4.3
console.log("== Task 4.3");

const s = Symbol("id");

//alert(s); // що станеться? відповідь ==> ERROR! Cannot convert a Symbol value to a string
/*
	club.js:74 Uncaught TypeError: Failed to execute 'alert' on 'Window': 
	Cannot convert a Symbol value to a string 
*/

alert(String(s)); // а так? відповідь ==> Symbol(id)
alert(s.toString()); // а так? відповідь ==> Symbol(id)
alert(s.description); // а так? відповідь ==> id

console.log(s); // що станеться? відповідь ==> Symbol(id)
console.log(String(s)); // а так? відповідь ==> Symbol(id)
console.log(s.toString()); // а так? відповідь ==> Symbol(id)
console.log(s.description); // а так? відповідь ==> id

// Task 4.4
console.log("== Task 4.4");

const uniqueKey = Symbol("meta");
const data = {
  publicName: "Alice",
  [uniqueKey]: "секретна інформація",
};

console.log(data);
console.log(data[uniqueKey]); // відповідь ==> секретна інформація
console.log(data.uniqueKey); // а так? відповідь ==> undefined
console.log(Object.keys(data)); // відповідь ==> виведе лише ['publicName']

/*  
	Object.keys() не показує Symbol-ключі.
	Це корисно для прихованих службових даних, 
	які не повинні брати участь у звичайному переборі властивостей.
*/

// Task 4.5
console.log("== Task 4.5");

const club = [member1, member2, member3, twin1, twin2];

function findMember(memberSymbol) {
  const member = club.find((item) => item.id === memberSymbol);

  return member || "Member not found";
}

console.log(findMember(member3.id)); // ==> {id: Symbol(member), name: 'Thor', joinDate: '2026-07-23'}

console.log(findMember(Symbol("member"))); // ==> "Member not found"

// 1. Чому другий пошук не працює?
// Symbol("member") щоразу створює новий унікальний Symbol.

// 2. Опис "member" лише допомагає читати код і не робить Symbol однаковими.
// Тому підробити існуючий id неможливо.

// Task 4.6
console.log("== Task 4.6");

const a = Symbol("shared");
const b = Symbol("shared");
console.log(a === b); // false

const c = Symbol.for("shared");
const d = Symbol.for("shared");
console.log(c === d); // TRUE!!! тому що Symbol.for() повертає один і той самий Symbol

/* 1. який результат ви очікували для c === d;
	true, якщо c і d створені через Symbol.for("member"),
	тому що Symbol.for() повертає один і той самий Symbol з глобального реєстру символів.
*/

/* 2. чому JavaScript надає дві різні можливості: одну для унікальних, іншу для спільних символів;

	Symbol() створює новий унікальний символ для випадків,
	коли потрібен неповторний ідентифікатор.

	Symbol.for() повертає спільний символ за ключем,
	щоб різні частини програми могли використовувати один і той самий Symbol.
*/

/* 3. вигадайте один сценарій, коли Symbol.for буде кращий за Symbol.

	
	Наприклад, якщо кілька модулів програми повинні звертатися
	до однієї й тієї самої службової властивості об'єкта.

	Тоді всі модулі можуть використовувати Symbol.for("settings")
	і отримувати однаковий Symbol.


	
	СЦЕНАРІЙ клубу з Symbol.for()

// Бетмен залишив Месникам пароль для доступу до Бет-печери. 
// Symbol.for() використовується, щоб різні системи могли отримати 
// один і той самий символ-пароль. 
// 
*/

console.log("СЦЕНАРІЙ клубу з Symbol.for()");

const batcavePassword = Symbol.for("BatcaveAccess_DCtheBest!!!");

// Наприклад, система Людини-Павука отримує пароль:
const spiderManPassword = Symbol.for("BatcaveAccess_DCtheBest!!!");
console.log(batcavePassword === spiderManPassword); // true
// Якби хитрий Локі створив новий Symbol з таким самим описом, це був би інший пароль:
const fakeLokiPassword = Symbol("BatcaveAccess_DCtheBest!!!");
console.log(batcavePassword === fakeLokiPassword); // FALSE!!!

/* 
	СЦЕНАРІЙ Спільні ключі між різними модулями, а також однакові назви властивостей
*/
console.log("СЦЕНАРІЙ Спільні ключі між різними модулями");

// user.js
const userRole = Symbol.for("userRole");

const user = {
  name: "Tony Stark",
  userRole: "something about user role", // !!! NO CONFLICT
  [userRole]: "admin",
};
console.log(user[userRole]); // ==> 'admin'
console.log(user.userRole); // ==> 'something about user role' !!! NO CONFLICT

// admin-panel.js
const USER_ROLE_PANEL = Symbol.for("userRole");

console.log(user[USER_ROLE_PANEL]); // ==> 'admin'
