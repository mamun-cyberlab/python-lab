(() => {
"use strict";
const raw = [["Python Fundamentals","Learn Python's building blocks: syntax, values, names, input and operators.",["Introduction to Python","Installing Python","Python IDE / Code Editor","Python Syntax","Comments (#)","Indentation","Print (print())","Input (input())","Variables","Constants","Data Types","Type Conversion","Numbers (int, float, complex)","Strings (str)","Booleans (bool)","None Type","Operators","Arithmetic Operators","Comparison Operators","Logical Operators","Assignment Operators","Membership Operators","Identity Operators","Bitwise Operators"]],["Conditions & Loops","Control program decisions and repeat work safely using conditions and loops.",["If Statement","If-Else","If-Elif-Else","Nested If","For Loop","While Loop","Nested Loop","Break","Continue","Pass","Range()","Loop Else","List Comprehension","Match-Case"]],["Data Structures","Store, organize, search and transform related values using Python collections.",["Lists","List Methods","Tuples","Tuple Methods","Sets","Set Methods","Dictionaries","Dictionary Methods","Nested Lists","Nested Dictionaries","Unpacking","Slicing","Indexing","Iterables","Iterators","Generators"]],["Functions","Create reusable programs, pass information into functions and return results.",["Functions","Def Keyword","Function Parameters","Arguments","Positional Arguments","Keyword Arguments","Default Arguments","*args","**kwargs","Return Statement","Lambda Functions","Recursive Functions","Scope (Local & Global)","Higher-Order Functions","Map()","Filter()","Reduce()","Decorators"]],["File Handling","Read, create, update and safely organize data stored in files and folders.",["File Handling","Open()","Read()","Readline()","Readlines()","Write()","Append()","Close()","With Statement","Text Files","CSV Files","JSON Files","Binary Files","File & Directory Management","pathlib Module"]],["Errors & Exceptions","Recognize errors, handle exceptional situations and make programs fail safely.",["Errors","Syntax Errors","Runtime Errors","Exceptions","Try","Except","Else","Finally","Raise","Custom Exceptions","Assertions"]],["Object-Oriented Programming","Model real-world concepts with classes and objects, and reuse behaviour safely.",["Classes","Objects","Attributes","Methods","Constructor (__init__)","Self","Inheritance","Multiple Inheritance","Encapsulation","Polymorphism","Abstraction","Method Overriding","Class Methods","Static Methods","Properties","Magic Methods","Dataclasses"]],["Advanced Python","Explore reusable modules, typing, asynchronous work and Python runtime concepts.",["Modules","Packages","Import","Virtual Environments","Pip","Regular Expressions (Regex)","Itertools","Collections","Date & Time","Random Module","Math Module","Statistics","Type Hints","Async Programming","Await","Threading","Multiprocessing","Memory Management","Context Managers","Metaclasses"]],["Database & APIs","Connect programs to databases and web services, and build documented APIs.",["SQL Basics","SQLite","Database Connection","CRUD Operations","SQL Queries","REST API","HTTP Requests","JSON API","Requests Library","API Authentication","Flask","Django","FastAPI"]],["Testing & Development","Build maintainable software with tests, debugging, version control and deployment.",["Debugging","Unit Testing","Pytest","Unittest","Logging","Code Formatting","PEP 8","Type Checking","Git & GitHub","Project Structure","Documentation","Deployment"]],["Cybersecurity with Python","Use Python for defensive automation in systems and networks you own or are authorized to test.",["Python for Cybersecurity","Socket Programming","TCP / UDP","IP Address Handling","DNS Lookup","Port Scanning (Authorized Labs)","Network Programming","HTTP Security","Password Strength Checker","Hashing","Encryption & Decryption","Cryptography","File Integrity Checker","Log Analyzer","Basic Malware Analysis","Secure Coding","Vulnerability Assessment","Ethical Hacking Automation"]],["Practical Projects","Combine the concepts into useful beginner, intermediate and defensive lab projects.",["Calculator","Number Guessing Game","To-Do List","Password Generator","Password Strength Checker","Student Management System","File Organizer","Web Scraper","Weather App","Chat Application","Network Scanner","Security Log Analyzer","Personal Cybersecurity Toolkit"]]];
const storageKey = "mclPythonAcademyProgressV1";
const root = document.querySelector("#page-python");
if (!root) return;
const oldGrid = root.querySelector(".python-lesson-grid");
if (!oldGrid) return;
const all = raw.flatMap((level, li) => level[2].map((title, ti) => ({
 id: "pyacademy-" + (li+1) + "-" + (ti+1), level: li+1, levelName: level[0],
 levelIntro: level[1], number: ti+1, title
})));
const descriptions = [
"Understand the Python language and the role this concept plays when writing, running and reading programs.",
"Learn how this control-flow feature works, when to use it, and how to avoid common logic mistakes.",
"Understand how this collection or iteration tool stores, accesses and processes data.",
"Learn how to define, call and reuse this function feature, including its inputs, outputs and scope.",
"Understand how to access files safely, choose the correct mode and handle stored information without losing data.",
"Learn how to recognize this error condition and respond clearly instead of allowing a program to fail unexpectedly.",
"Understand the object-oriented idea, how Python represents it and how it supports reusable, maintainable code.",
"Study the Python runtime or standard-library feature, its purpose, trade-offs and situations where it is useful.",
"Learn how Python exchanges data with databases or web services, including validation and safe error handling.",
"Learn how to verify, maintain and deliver Python code with repeatable development practices.",
"Study the defensive security concept and how Python can help inspect or protect systems within an authorized lab.",
"Build this project in small steps, test normal and unusual inputs, and document what the finished program does."
];
const objectives = [
"By the end, you should be able to explain the idea in your own words, recognize it in code and write a small example.",
"By the end, you should be able to predict the program flow, write the construct correctly and test edge cases.",
"By the end, you should be able to choose the right data structure, access its values and explain its behaviour.",
"By the end, you should be able to write reusable code, pass suitable arguments and check the returned result.",
"By the end, you should be able to perform the operation, close or release resources safely and handle missing data.",
"By the end, you should be able to identify the cause, handle the expected failure and show a useful message.",
"By the end, you should be able to explain the relationship between classes and objects and implement a small example.",
"By the end, you should be able to describe the feature, use its basic interface and identify when it is appropriate.",
"By the end, you should be able to exchange structured data safely and handle unavailable or invalid responses.",
"By the end, you should be able to apply the practice and verify the result with a repeatable check.",
"By the end, you should be able to use the technique only on systems and data you own or have explicit permission to test.",
"By the end, you should have a working small project, test notes and an explanation of the decisions you made."
];
const practice = [
"Create a short Python file that demonstrates this topic. Change at least two values, run it, and write down what changed.",
"Write a small program using this concept. Test a normal case, a boundary case and an unexpected input.",
"Create a collection with at least five sample values. Access, update or process them using this topic.",
"Write a reusable function related to your own learning lab. Test it with at least three different inputs.",
"Create a small sample file, perform the operation and verify the file contents. Never overwrite important files.",
"Intentionally trigger a harmless error in a tiny local example, then handle it and explain the output.",
"Model a simple object such as a Student or LabTool. Create instances and test the relevant behaviour.",
"Write a minimal experiment, run it, and compare the result with the documented behaviour.",
"Use sample or local test data only. Validate inputs and handle a missing service or invalid response.",
"Apply the practice to one of your own small scripts and record how you verified it.",
"Use only localhost, a private practice dataset or an isolated lab you are authorized to test. Record scope and findings.",
"Build a minimal working version, test it, improve one feature and write a short README."
];
const syntax = [
"# Python example\nprint('Hello, Python!')",
"# Example: make a decision\nvalue = 10\nif value > 5:\n    print('Greater than five')",
"# Example: store and process values\nitems = ['Python', 'Git', 'Linux']\nfor item in items:\n    print(item)",
"# Example: reusable function\ndef greet(name):\n    return 'Hello, ' + name\n\nprint(greet('Mamun'))",
"# Example: safe file handling\nfrom pathlib import Path\n\npath = Path('notes.txt')\npath.write_text('My Python notes', encoding='utf-8')\nprint(path.read_text(encoding='utf-8'))",
"# Example: handle an expected error\ntry:\n    number = int('not a number')\nexcept ValueError:\n    print('Please enter a valid number')",
"# Example: class and object\nclass Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student('Mamun')\nprint(student.name)",
"# Example: standard-library module\nimport math\nprint(math.sqrt(25))",
"# Example: structured local data\nrecord = {'name': 'Mamun', 'level': 'beginner'}\nprint(record['name'])",
"# Example: simple test\ndef add(a, b):\n    return a + b\n\nassert add(2, 3) == 5",
"# Example: defensive file hash\nimport hashlib\n\ndata = b'authorized lab sample'\nprint(hashlib.sha256(data).hexdigest())",
"# Project starter\ndef main():\n    print('Project ready')\n\nif __name__ == '__main__':\n    main()"
];
let completed = [];
try { const saved = JSON.parse(localStorage.getItem(storageKey) || "[]"); if (Array.isArray(saved)) completed = saved; } catch {}
const intro = root.querySelector(".page-intro");
if (intro) {
 const eyebrow = intro.querySelector(".eyebrow"); if (eyebrow) eyebrow.textContent = "PYTHON ACADEMY · BEGINNER TO ADVANCED";
 const heading = intro.querySelector("h2"); if (heading) heading.textContent = "Complete Python Academy";
 const para = intro.querySelector("p"); if (para) para.textContent = "১২টি Level ও ১৯১টি topic. প্রতিটি topic-এ ধারণা, শেখার লক্ষ্য, উদাহরণ, অনুশীলন এবং অগ্রগতি সংরক্ষণের ব্যবস্থা আছে।";
}
const panel = document.createElement("section"); panel.className = "academy-shell";
panel.innerHTML = '<div class="academy-summary"><div><strong>191</strong><span>Learning topics</span></div><div><strong>12</strong><span>Learning levels</span></div><div><strong id="academy-done">0</strong><span>Completed</span></div></div><div class="academy-progress"><div><b id="academy-progress-label">0 / 191 completed</b><span id="academy-progress-percent">0%</span></div><div class="academy-track"><i id="academy-progress-fill"></i></div></div><div class="academy-tools"><label class="sr-only" for="academy-search">Search Python topics</label><input id="academy-search" type="search" placeholder="Search topics: loop, function, OOP, JSON…"><label class="sr-only" for="academy-level">Filter by level</label><select id="academy-level"><option value="all">All 12 levels</option>'+raw.map((l,i)=>'<option value="'+(i+1)+'">Level '+(i+1)+' · '+l[0]+'</option>').join("")+'</select></div><div id="academy-levels"></div><section id="academy-detail" class="academy-detail" hidden aria-live="polite"></section>';
oldGrid.replaceWith(panel);
const list = panel.querySelector("#academy-levels"), detail = panel.querySelector("#academy-detail");
function updateProgress() {
 const n = completed.length, pct = Math.round(n / all.length * 100);
 panel.querySelector("#academy-done").textContent = n;
 panel.querySelector("#academy-progress-label").textContent = n+" / "+all.length+" completed";
 panel.querySelector("#academy-progress-percent").textContent = pct+"%";
 panel.querySelector("#academy-progress-fill").style.width = pct+"%";
}
function render() {
 const q = panel.querySelector("#academy-search").value.trim().toLowerCase();
 const selected = panel.querySelector("#academy-level").value;
 list.replaceChildren();
 raw.forEach((level, li) => {
  const levelNo = li+1;
  if (selected !== "all" && Number(selected) !== levelNo) return;
  const items = all.filter(x => x.level === levelNo && (!q || (x.title+" "+level[0]).toLowerCase().includes(q)));
  if (!items.length) return;
  const group = document.createElement("details"); group.className = "academy-level"; group.open = !!q || selected !== "all" || levelNo === 1;
  const summary = document.createElement("summary");
  const left = document.createElement("span"); left.innerHTML = '<b>Level '+String(levelNo).padStart(2,"0")+' · '+level[0]+'</b><small>'+level[1]+'</small>';
  const right = document.createElement("span"); right.className = "academy-count"; right.textContent = items.filter(x=>completed.includes(x.id)).length+" / "+items.length+" done";
  summary.append(left,right); group.append(summary);
  const cards = document.createElement("div"); cards.className = "academy-topic-grid";
  items.forEach(item => {
   const card = document.createElement("article"); card.className = "academy-topic"+(completed.includes(item.id)?" is-done":"");
   const tag = document.createElement("span"); tag.className="tag"; tag.textContent="Topic "+String(item.number).padStart(2,"0");
   const h = document.createElement("h3"); h.textContent=item.title;
   const p = document.createElement("p"); p.textContent=descriptions[item.level-1];
   const btn = document.createElement("button"); btn.type="button"; btn.className="open-lesson-button"; btn.textContent="Study topic →";
   btn.addEventListener("click",()=>open(item));
   card.append(tag,h,p,btn); cards.append(card);
  });
  group.append(cards); list.append(group);
 });
}
function open(item) {
 const idx=item.level-1, done=completed.includes(item.id);
 detail.replaceChildren(); detail.hidden=false;
 const head=document.createElement("div"); head.className="academy-detail-head";
 const heading=document.createElement("div"); const eyebrow=document.createElement("span"); eyebrow.className="eyebrow"; eyebrow.textContent="LEVEL "+item.level+" · TOPIC "+item.number;
 const h=document.createElement("h3"); h.textContent=item.title; heading.append(eyebrow,h);
 const close=document.createElement("button"); close.type="button"; close.className="secondary-button"; close.textContent="Close"; close.addEventListener("click",()=>detail.hidden=true);
 head.append(heading,close);
 const blocks=[
 ["What you will learn",descriptions[idx]+" "+raw[idx][1]],
 ["Learning objective",objectives[idx]],
 ["Practice task",practice[idx]]
 ];
 detail.append(head);
 blocks.forEach(([title,body])=>{const sh=document.createElement("h4");sh.textContent=title;const p=document.createElement("p");p.textContent=body;detail.append(sh,p);});
 const sh=document.createElement("h4");sh.textContent="Example code"; const pre=document.createElement("pre");pre.className="academy-code";pre.textContent=syntax[idx];detail.append(sh,pre);
 const note=document.createElement("p");note.className="academy-tip";note.textContent="Run the example in Python Practice Lab. Change the values and compare the output. The example is a starting point; use the practice task to check your understanding.";detail.append(note);
 const actions=document.createElement("div");actions.className="academy-actions";
 const run=document.createElement("button");run.type="button";run.className="primary-button";run.textContent="Open Python Practice Lab";run.addEventListener("click",()=>{const nav=document.querySelector('.nav-link[data-page="python-lab"]');nav?.click();});
 const mark=document.createElement("button");mark.type="button";mark.className="secondary-button";mark.textContent=done?"Mark as not complete":"Mark topic complete";
 mark.addEventListener("click",()=>{completed=done?completed.filter(x=>x!==item.id):[...completed,item.id];localStorage.setItem(storageKey,JSON.stringify(completed));updateProgress();render();open(item);});
 actions.append(run,mark);detail.append(actions);detail.scrollIntoView({behavior:"smooth",block:"start"});
}
panel.querySelector("#academy-search").addEventListener("input",render);
panel.querySelector("#academy-level").addEventListener("change",render);
updateProgress();render();
})();