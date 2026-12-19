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
 const heading=document.createElement("div"); const eyebrow=document.createElement("span"); eyebrow.className="eyebrow"; eyebrow.textContent="LEVEL "+item.level+" · TOPIC "+item.number+" · "+item.levelName;
 const h=document.createElement("h3"); h.textContent=item.title; heading.append(eyebrow,h);
 const close=document.createElement("button"); close.type="button"; close.className="secondary-button"; close.textContent="Close"; close.addEventListener("click",()=>detail.hidden=true);
 head.append(heading,close); detail.append(head);
 const notes = {
 "For Loop":"A for loop visits each item in an iterable one at a time. Python assigns the current item to the loop variable, runs the indented body, then moves to the next item. Use it when the number of items is known or when processing a collection.",
 "While Loop":"A while loop repeats its indented body while its condition remains True. Update the condition's data inside the loop so it can eventually become False; otherwise the loop may run forever.",
 "Break":"break immediately exits the nearest enclosing loop. Use it when a search or task is finished early; code after the loop continues normally.",
 "Continue":"continue skips the rest of the current loop iteration and starts the next iteration. It does not end the entire loop.",
 "Pass":"pass is a placeholder statement that performs no action. It is useful when Python requires a statement but you plan to implement the block later.",
 "Range()":"range() produces a sequence of integers, commonly used with for loops. The stop value is excluded; range(2, 5) produces 2, 3 and 4.",
 "List Comprehension":"A list comprehension builds a new list from an iterable in a compact expression. It can include a condition, but a normal loop is often clearer for complex logic.",
 "Match-Case":"match compares a value against case patterns and runs the first matching branch. It is useful for clear multi-way decisions; it requires Python 3.10 or newer.",
 "Functions":"A function is a named, reusable block of code. Define it once, call it when needed, and use parameters and return values to make it useful with different data.",
 "Def Keyword":"def starts a function definition. The indented statements below it form the function body; defining a function does not run it until it is called.",
 "Return Statement":"return ends a function call and sends a value back to the caller. A function without an explicit return value returns None.",
 "Lambda Functions":"A lambda expression creates a small anonymous function containing one expression. Use it for short callbacks or sort keys; use def for readable multi-step logic.",
 "Recursive Functions":"A recursive function calls itself. It needs a base case that stops recursion and a step that moves toward that case, otherwise it can exceed the recursion limit.",
 "Decorators":"A decorator wraps a function or class to add or change behaviour without editing its original body. The @decorator syntax applies the wrapper when the function is defined.",
 "Lists":"A list is an ordered, mutable collection. It can contain repeated values and mixed types; use indexing to access an item and append() to add one.",
 "Tuples":"A tuple is an ordered, immutable collection. It is useful for fixed groups of values that should not be changed after creation.",
 "Sets":"A set stores unique hashable values and does not provide positional indexing. Use it for membership tests and removing duplicates.",
 "Dictionaries":"A dictionary stores key-value pairs. Keys must be hashable and unique; use get() when a key may be absent.",
 "Slicing":"Slicing extracts part of a sequence with start:stop:step. The stop position is excluded, and a negative step can reverse a sequence.",
 "Indexing":"Indexing accesses one sequence item by position. Python starts at index 0; negative indexes count from the end.",
 "Iterators":"An iterator supplies values one at a time with next() and remembers its current position. iter() obtains an iterator from an iterable.",
 "Generators":"A generator yields values lazily, usually with yield. It can process large sequences without storing every result in memory at once.",
 "Try":"try marks code that may raise an exception. Put the risky operation in the try block and handle only expected errors in matching except blocks.",
 "Except":"except handles an exception raised in the associated try block. Catch specific exception types instead of using a broad except that can hide programming bugs.",
 "Finally":"finally runs whether the try block succeeds or raises an exception. Use it for cleanup that must happen, although with is usually better for managed resources.",
 "Raise":"raise deliberately triggers an exception. Use it when a function receives invalid data or cannot safely complete its job.",
 "Classes":"A class defines a blueprint for creating objects. It groups data (attributes) and behaviour (methods) into one reusable type.",
 "Objects":"An object is an instance of a class. Each object has its own state and can use the methods defined by its class.",
 "Constructor (__init__)":"__init__ initializes a newly created instance. Python calls it automatically after allocating the object; self refers to that instance.",
 "Inheritance":"Inheritance lets a child class reuse and extend a parent class. Use it for a genuine 'is-a' relationship and avoid deep, confusing hierarchies.",
 "Encapsulation":"Encapsulation groups data with the methods that operate on it and defines a clear interface. A leading underscore conventionally marks an internal attribute in Python.",
 "Polymorphism":"Polymorphism lets different object types respond to the same operation through compatible methods. Code can work with behaviour rather than checking every concrete class.",
 "Modules":"A module is a Python file that can define functions, classes and values for reuse. import makes those names available to another module.",
 "Virtual Environments":"A virtual environment isolates a project's installed packages from other projects. Create one with python -m venv .venv and activate it before installing dependencies.",
 "Pip":"pip installs and manages Python packages from package indexes. Prefer a project virtual environment and record dependencies for reproducible setup.",
 "Regular Expressions (Regex)":"Regular expressions describe text patterns for searching, matching and replacing. Python's re module supports them; use raw strings such as r'\\d+' for patterns.",
 "SQLite":"SQLite is a lightweight relational database stored in a local file. Python's built-in sqlite3 module can create tables and execute parameterized SQL.",
 "CRUD Operations":"CRUD means Create, Read, Update and Delete—the four common operations for persistent records. Validate input and use SQL parameters rather than string-building queries.",
 "REST API":"A REST-style API exposes resources over HTTP using methods such as GET, POST, PUT/PATCH and DELETE. Check status codes and validate returned data.",
 "Debugging":"Debugging is the systematic process of reproducing a problem, inspecting state, locating its cause and verifying a fix. Change one thing at a time.",
 "Unit Testing":"A unit test checks one small unit of behaviour with controlled inputs and expected results. Tests should be repeatable and independent.",
 "Hashing":"A cryptographic hash maps data to a fixed-length digest. It is useful for integrity checks; password storage needs a dedicated password-hashing algorithm such as Argon2 or scrypt, not plain SHA-256.",
 "Encryption & Decryption":"Encryption uses a key to turn readable data into ciphertext; decryption uses the appropriate key to recover it. Use a reviewed library and authenticated encryption rather than inventing a cipher.",
 "Socket Programming":"Socket programming lets applications exchange data over a network. Practise with localhost or systems you own, and handle timeouts and connection errors.",
 "Port Scanning (Authorized Labs)":"A port scan checks which network services respond on a target host. Only scan localhost, your own devices or a lab where you have explicit permission; record the approved scope first.",
 "File Integrity Checker":"A file integrity checker computes a cryptographic digest and compares it with a trusted baseline to detect unexpected changes. Protect the baseline so an attacker cannot silently replace both.",
 "Log Analyzer":"A log analyzer parses records, filters relevant events and summarizes patterns. Avoid exposing secrets or personal data in reports and test with sample logs."
 };
 const note=notes[item.title] || item.title+" is part of "+item.levelName+". "+descriptions[idx]+" Study its purpose, the inputs it accepts, the result or behaviour it produces, and how it interacts with nearby Python concepts. Compare it with similar tools before choosing it in a program.";
 const blocks=[
 ["Detailed explanation",note],
 ["Why this topic matters","You will meet this concept when building real Python programs. Learn the vocabulary, read the example line by line, predict what happens, then change one part and run it again."],
 ["Learning objective",objectives[idx]],
 ["Common mistakes to avoid","Check spelling and capitalization, keep indentation consistent, use values of the expected type, and test both normal and boundary cases. Read the full error message instead of guessing."]
 ];
 blocks.forEach(([title,body])=>{const sh=document.createElement("h4");sh.textContent=title;const p=document.createElement("p");p.textContent=body;detail.append(sh,p);});
 const sh=document.createElement("h4");sh.textContent="Example code"; const pre=document.createElement("pre");pre.className="academy-code";pre.textContent=syntax[idx];detail.append(sh,pre);
 const practiceHead=document.createElement("h4");practiceHead.textContent="Practical exercise";const practiceText=document.createElement("p");practiceText.textContent=practice[idx];detail.append(practiceHead,practiceText);
 const quizHead=document.createElement("h4");quizHead.textContent="Quick knowledge check";detail.append(quizHead);
 const quiz=document.createElement("div");quiz.className="academy-quiz";
 const question=document.createElement("p");question.textContent="Which approach is best when learning "+item.title+"?";quiz.append(question);
 const choices=["Copy code without understanding it.","Read the example, predict the result, run it, then test a changed input.","Use it on systems or data without checking permission."];
 const correct=1;let selected=-1;
 choices.forEach((choice,i)=>{const label=document.createElement("label");label.className="academy-choice";const radio=document.createElement("input");radio.type="radio";radio.name="academy-quiz-"+item.id;radio.value=String(i);radio.addEventListener("change",()=>{selected=i;});label.append(radio,document.createTextNode(choice));quiz.append(label);});
 const check=document.createElement("button");check.type="button";check.className="secondary-button";check.textContent="Check answer";
 const feedback=document.createElement("p");feedback.className="academy-quiz-feedback";feedback.setAttribute("aria-live","polite");
 check.addEventListener("click",()=>{feedback.textContent=selected<0?"Choose an answer first.":selected===correct?"Correct. Understanding and testing the code is the best way to learn.":"Not quite. The best answer is to understand, predict, run and test the example.";feedback.classList.toggle("is-correct",selected===correct);});
 quiz.append(check,feedback);detail.append(quiz);
 const noteBox=document.createElement("p");noteBox.className="academy-tip";noteBox.textContent="Run the example in Python Practice Lab. Change the values and compare the output. The example is a level starter; the exercise asks you to apply this individual topic.";detail.append(noteBox);
 const actions=document.createElement("div");actions.className="academy-actions";
 const run=document.createElement("button");run.type="button";run.className="primary-button";run.textContent="Open Python Practice Lab";run.addEventListener("click",()=>{document.querySelector('.nav-link[data-page="python-lab"]')?.click();});
 const mark=document.createElement("button");mark.type="button";mark.className="secondary-button";mark.textContent=done?"Mark as not complete":"Mark topic complete";
 mark.addEventListener("click",()=>{completed=done?completed.filter(x=>x!==item.id):[...completed,item.id];localStorage.setItem(storageKey,JSON.stringify(completed));updateProgress();render();open(item);});
 actions.append(run,mark);detail.append(actions);detail.scrollIntoView({behavior:"smooth",block:"start"});
}
panel.querySelector("#academy-search").addEventListener("input",render);
panel.querySelector("#academy-level").addEventListener("change",render);
updateProgress();render();
})();