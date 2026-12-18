

var mathplace;

function divisible(a, b) {
  return ((a / b) == Math.floor(a / b));
}

function gcd(a, b) {
  if (b == 0) return a;
  return gcd(b, a % b);
}

function Fraco(top, bottom) {
  this.top = top;
  this.bottom = bottom;
}

Fraco.prototype.isValid = function() {
  if (this.top === undefined ||
      this.bottom === undefined) {
    return false;
  }
  return true;
}

Fraco.prototype.Simplify = function() {
  if (!this.isValid()) return new Fraco();
  let g = gcd(this.top, this.bottom);
  let a = this.top / g;
  let b = this.bottom / g;
  return new Fraco(a, b);
}

Fraco.prototype.Add = function(f2) {
  let bottom = this.bottom * f2.bottom;
  let top = this.top * f2.bottom +
      f2.top * this.bottom;
  let answer = new Fraco(top, bottom);
  return answer.Simplify();
}

Fraco.prototype.toString = function(asLatex) {
  let top = this.top ? this.top : "?";
  let bottom = this.bottom ? this.bottom : "?";
  if (asLatex) {
    if (this.bottom === 1) {
      return `${top}`;
    }
    return `\\frac{${top}}{${bottom}}`;
  }
  return `${top} / ${bottom}`;
}

function Equation(term1, term2) {
  this.term1 = term1;
  this.term2 = term2;
}

Equation.prototype.addTerms = function() {
  return this.term1.Add(this.term2); 
}

Equation.prototype.toString = function() {
  return this.term1.toString(true) + " + " +
      this.term2.toString(true);
}

function Problem(question, answer) {
  this.question = question;
  this.answer = answer;
}

Problem.prototype.solve = function() {
  this.answer = this.question.addTerms();
}

Problem.prototype.toString = function() {
  return this.question.toString(true) + " = " +
    this.answer.toString(true);
}

function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min) ) + min;
}

var problems;

function createFractions() {
  problems = [];
  let l = 1;
  let h = 30;
  for (let i = 0; i < 25; i++) {
    let term1 = new Fraco(getRndInteger(l, h),
        getRndInteger(l, h));
    let term2 = new Fraco(getRndInteger(l, h),
        getRndInteger(l, h));
    let e = new Equation(term1, term2);
    let p = new Problem(e, new Fraco());
    problems.push(p);
  }
}

function solveProblems() {
  problems.forEach(p => p.solve());
}

function drawProblems() {
  let output = "\\begin{array}{ccccc}\n";
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      output += problems[i + j*5].toString(); 
      output += (j < 4) ? " & " : " \\\\[0.2 em] ";
    }
  }
  output += "\\end{array}";
  katex.render(output, mathplace, {
    throwOnError: false
  });
}

function pressedButton() {
  solveProblems();
  drawProblems();
}

function newProblems() {
  createFractions();
  drawProblems();
}

function begin() {
  mathplace = document.getElementById("mathplace");
  createFractions();
  drawProblems();
  let btnSimp = document.getElementById("btnSimp");
  btnSimp.addEventListener("click", pressedButton);
  let btnNewProblems = document.getElementById("btnNewProblems");
  btnNewProblems.addEventListener("click", newProblems);
}

window.addEventListener("load", begin);
