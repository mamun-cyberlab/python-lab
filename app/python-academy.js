(() => {
"use strict";
const raw = [["Python Fundamentals","Learn Python's building blocks: syntax, values, names, input and operators.",["Introduction to Python","Installing Python","Python IDE / Code Editor","Python Syntax","Comments (#)","Indentation","Print (print())","Input (input())","Variables","Constants","Data Types","Type Conversion","Numbers (int, float, complex)","Strings (str)","Booleans (bool)","None Type","Operators","Arithmetic Operators","Comparison Operators","Logical Operators","Assignment Operators","Membership Operators","Identity Operators","Bitwise Operators"]],["Conditions & Loops","Control program decisions and repeat work safely using conditions and loops.",["If Statement","If-Else","If-Elif-Else","Nested If","For Loop","While Loop","Nested Loop","Break","Continue","Pass","Range()","Loop Else","List Comprehension","Match-Case"]],["Data Structures","Store, organize, search and transform related values using Python collections.",["Lists","List Methods","Tuples","Tuple Methods","Sets","Set Methods","Dictionaries","Dictionary Methods","Nested Lists","Nested Dictionaries","Unpacking","Slicing","Indexing","Iterables","Iterators","Generators","Yield From"]],["Functions","Create reusable programs, pass information into functions and return results.",["Functions","Def Keyword","Docstrings","Function Parameters","Arguments","Positional Arguments","Keyword Arguments","Default Arguments","Keyword-only Arguments","*args","**kwargs","Return Statement","Lambda Functions","Recursive Functions","Closures","Scope (Local & Global)","Higher-Order Functions","Map()","Filter()","Reduce()","Decorators"]],["File Handling","Read, create, update and safely organize data stored in files and folders.",["File Handling","Open()","Read()","Readline()","Readlines()","Write()","Append()","Close()","With Statement","Text Files","CSV Files","JSON Files","Binary Files","File & Directory Management","pathlib Module"]],["Errors & Exceptions","Recognize errors, handle exceptional situations and make programs fail safely.",["Errors","Syntax Errors","Runtime Errors","Exceptions","Try","Except","Else","Finally","Raise","Custom Exceptions","Assertions"]],["Object-Oriented Programming","Model real-world concepts with classes and objects, and reuse behaviour safely.",["Classes","Objects","Attributes","Methods","Constructor (__init__)","Self","Inheritance","Multiple Inheritance","Encapsulation","Polymorphism","Abstraction","Method Overriding","Class Methods","Static Methods","Properties","Magic Methods","Dataclasses"]],["Advanced Python","Explore reusable modules, typing, asynchronous work and Python runtime concepts.",["Modules","Packages","Import","Virtual Environments","Pip","Regular Expressions (Regex)","Itertools","Collections","Date & Time","Random Module","Math Module","Statistics","Type Hints","Walrus Operator","Environment Variables","Async Programming","Await","Threading","Multiprocessing","Memory Management","Context Managers","Metaclasses"]],["Database & APIs","Connect programs to databases and web services, and build documented APIs.",["SQL Basics","SQLite","Database Connection","CRUD Operations","SQL Queries","REST API","HTTP Requests","JSON API","Requests Library","API Authentication","Flask","Django","FastAPI"]],["Testing & Development","Build maintainable software with tests, debugging, version control and deployment.",["Debugging","Unit Testing","Pytest","Unittest","Logging","Code Formatting","PEP 8","Type Checking","Git & GitHub","Project Structure","Documentation","Deployment"]],["Cybersecurity with Python","Use Python for defensive automation in systems and networks you own or are authorized to test.",["Python for Cybersecurity","Socket Programming","TCP / UDP","IP Address Handling","DNS Lookup","Port Scanning (Authorized Labs)","Network Programming","HTTP Security","Password Strength Checker","Hashing","Encryption & Decryption","Cryptography","File Integrity Checker","Log Analyzer","Basic Malware Analysis","Secure Coding","Vulnerability Assessment","Ethical Hacking Automation"]],["Practical Projects","Combine the concepts into useful beginner, intermediate and defensive lab projects.",["Calculator","Number Guessing Game","To-Do List","Password Generator","Password Strength Checker","Student Management System","File Organizer","Web Scraper","Weather App","Chat Application","Network Scanner","Security Log Analyzer","Personal Cybersecurity Toolkit"]]];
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
 const para = intro.querySelector("p"); if (para) para.textContent = "১২টি Level ও ১৯৭টি topic. প্রতিটি topic-এ ধারণা, শেখার লক্ষ্য, উদাহরণ, অনুশীলন এবং অগ্রগতি সংরক্ষণের ব্যবস্থা আছে।";
}
const panel = document.createElement("section"); panel.className = "academy-shell";
panel.innerHTML = '<div class="academy-summary"><div><strong>197</strong><span>Learning topics</span></div><div><strong>12</strong><span>Learning levels</span></div><div><strong id="academy-done">0</strong><span>Completed</span></div></div><div class="academy-progress"><div><b id="academy-progress-label">0 / 197 completed</b><span id="academy-progress-percent">0%</span></div><div class="academy-track"><i id="academy-progress-fill"></i></div></div><div class="academy-tools"><label class="sr-only" for="academy-search">Search Python topics</label><input id="academy-search" type="search" placeholder="Search topics: loop, function, OOP, JSON…"><label class="sr-only" for="academy-level">Filter by level</label><select id="academy-level"><option value="all">All 12 levels</option>'+raw.map((l,i)=>'<option value="'+(i+1)+'">Level '+(i+1)+' · '+l[0]+'</option>').join("")+'</select></div><div id="academy-levels"></div><section id="academy-detail" class="academy-detail" hidden aria-live="polite"></section>';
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
 Object.assign(notes, {
 "Comments (#)":"A comment begins with # and continues to the end of the line. Python ignores it while executing the program. Use comments to explain why a non-obvious decision exists, not to repeat every line.",
 "Indentation":"Indentation is the leading whitespace that groups statements into a block in Python. Use a consistent four spaces per level; inconsistent indentation can raise IndentationError or change the block structure.",
 "Print (print())":"print() writes values to standard output. It can display several values, use sep to choose a separator and end to control the ending text.",
 "Input (input())":"input() displays an optional prompt and returns the user's response as a string. Convert it with int() or float() when a numeric value is required, and handle invalid input.",
 "Variables":"A variable is a name bound to an object. Assignment uses =; Python determines the type at runtime, so a name can later refer to a different type.",
 "Constants":"Python has no enforced constant keyword. By convention, names written in UPPER_CASE signal values that should not be reassigned.",
 "Data Types":"A data type describes the kind of value and the operations supported by it. Common built-ins include int, float, str, bool, list, tuple, set and dict.",
 "Type Conversion":"Type conversion creates a value of another type, for example int('12') or str(12). Conversion can fail when the input text is not valid for the target type.",
 "Strings (str)":"A string is an immutable sequence of Unicode characters, written with single, double or triple quotes. Use f-strings to insert values clearly into text.",
 "Booleans (bool)":"bool has two values, True and False. Comparisons and logical expressions produce booleans, which are commonly used in conditions.",
 "None Type":"None is Python's special value for the absence of a value. Compare it with is None rather than using equality or assuming it means zero or an empty string.",
 "Arithmetic Operators":"Arithmetic operators perform numeric calculations: +, -, *, /, //, %, and **. Note that / returns a float, while // performs floor division.",
 "Comparison Operators":"Comparison operators such as ==, !=, <, <=, > and >= compare values and return True or False. Use == for value equality, not = which assigns.",
 "Logical Operators":"and, or and not combine or invert Boolean expressions. Python short-circuits and/or, so the right side may not be evaluated.",
 "Assignment Operators":"Assignment binds a name to a value; augmented forms such as += update a variable using an operation. Assignment is not the same as comparison.",
 "Membership Operators":"in and not in test whether a value is present in a collection or substring. For dictionaries, membership checks keys by default.",
 "Identity Operators":"is and is not test whether two references point to the same object. Use == to compare values; use is mainly for singleton checks such as None.",
 "Bitwise Operators":"Bitwise operators work on integer bits: &, |, ^, ~, << and >>. They are useful for masks and low-level data, but are different from Boolean and/or.",
 "If Statement":"An if statement runs its indented block only when its condition is truthy. The condition can be a comparison, a Boolean variable or another expression.",
 "If-Else":"if-else chooses between two paths: the if block runs when the condition is true; otherwise the else block runs.",
 "If-Elif-Else":"elif adds further conditions after an if. Python checks them from top to bottom and executes the first matching branch; else is the fallback.",
 "Nested If":"A nested if is an if statement inside another conditional block. Keep nesting shallow where possible; compound Boolean expressions can sometimes be clearer.",
 "Nested Loop":"A nested loop places one loop inside another. For each outer iteration, the inner loop completes its iterations, so total work can grow quickly.",
 "Loop Else":"A loop's else block runs if the loop finishes without break. It is often useful when searching for an item and distinguishing found from not found.",
 "Tuple Methods":"Tuples have two common methods: count() counts matching values and index() finds the first matching position. Since tuples are immutable, they have no append or remove method.",
 "List Methods":"List methods such as append(), extend(), insert(), remove(), pop(), sort() and reverse() modify or inspect a list. Many mutating methods return None.",
 "Set Methods":"Set methods include add(), discard(), remove(), union(), intersection() and difference(). Use discard() when a missing item should not raise KeyError.",
 "Dictionary Methods":"Dictionary methods include get(), keys(), values(), items(), update() and pop(). items() is useful for iterating over key-value pairs.",
 "Positional Arguments":"Positional arguments are matched to parameters by their order in the function call. Keep the order clear and use keyword arguments when that improves readability.",
 "Keyword Arguments":"Keyword arguments match a parameter by its name, so call order can be clearer. A parameter should not receive the same value both positionally and by keyword.",
 "Default Arguments":"A default argument value is used when the caller omits that parameter. Avoid mutable defaults such as [] because the same object is reused between calls.",
 "*args":"*args collects extra positional arguments into a tuple inside the function. Use it when a function genuinely accepts a variable number of positional values.",
 "**kwargs":"**kwargs collects extra keyword arguments into a dictionary. Inspect or pass those values deliberately rather than silently accepting unknown options.",
 "Scope (Local & Global)":"Scope determines where a name can be accessed. Local names belong to a function call; global names are module-level. Prefer passing values and returning results over changing globals.",
 "Map()":"map(function, iterable) lazily applies a function to each item and returns an iterator. Convert it to list when you need to inspect all results immediately.",
 "Filter()":"filter(function, iterable) lazily keeps items for which the function returns a truthy value. A list comprehension is often easier to read for simple filtering.",
 "Reduce()":"functools.reduce() combines an iterable into one accumulated result. Supply an initial value when appropriate; sum() or a loop is clearer for many common cases.",
 "With Statement":"with enters and exits a context manager automatically. It is commonly used for files so they are closed even if an exception occurs.",
 "CSV Files":"CSV stores tabular data as rows and columns in text form. Python's csv module handles quoting and delimiters more safely than splitting each line manually.",
 "JSON Files":"JSON represents structured data using objects, arrays, strings, numbers, booleans and null. Python's json module converts between JSON text and Python values.",
 "Binary Files":"Binary files contain bytes rather than decoded text. Open them with modes such as rb or wb and avoid assuming that arbitrary bytes are UTF-8 text.",
 "Syntax Errors":"A syntax error means Python cannot parse the code, often because of a missing colon, bracket or quote. Read the reported line and inspect the line just before it too.",
 "Runtime Errors":"A runtime error occurs while a program is executing, for example dividing by zero or accessing a missing key. Reproduce it with the smallest input that still fails.",
 "Assertions":"assert checks a condition during development and raises AssertionError when it is false. Do not use assertions for validating untrusted user input or essential security checks.",
 "Class Methods":"A class method receives the class as its first argument, conventionally cls, and is declared with @classmethod. It is often used for alternate constructors.",
 "Static Methods":"A static method is namespaced inside a class but receives no automatic self or cls argument. Use it for a related utility that does not need instance or class state.",
 "Properties":"@property exposes a method through attribute-style access. A setter can validate updates while preserving a simple public interface.",
 "Magic Methods":"Magic methods such as __init__, __str__, __len__ and __eq__ let objects integrate with Python syntax and built-ins. Implement only behaviour that makes sense for the class.",
 "Dataclasses":"@dataclass generates common methods such as __init__ and __repr__ from annotated fields. It is useful for classes mainly intended to store structured data.",
 "Date & Time":"The datetime module provides date, time, datetime and timedelta types. Prefer timezone-aware datetimes for real-world timestamps and store UTC where suitable.",
 "Random Module":"random provides pseudo-random values for simulations, games and sampling. It is not suitable for passwords, tokens or security-sensitive randomness; use secrets for those.",
 "Math Module":"math provides mathematical functions and constants such as sqrt(), ceil(), floor() and pi. Check domain and type requirements before calling a function.",
 "Type Hints":"Type hints document expected parameter and return types. They help editors and static checkers but are not automatically enforced at runtime.",
 "Async Programming":"Async programming uses cooperative concurrency for tasks that spend time waiting, such as network I/O. It does not automatically make CPU-heavy work faster.",
 "Await":"await pauses the current coroutine until an awaitable completes, allowing the event loop to run other tasks. It is used inside async functions.",
 "Threading":"Threads share a process's memory and can help with I/O-bound work. Protect shared mutable state and remember the CPython GIL can limit CPU-bound parallelism.",
 "Multiprocessing":"Multiprocessing uses separate processes and can run CPU-bound tasks in parallel. It has startup and data-transfer costs, so measure before adding complexity.",
 "Memory Management":"Python manages object memory automatically, including reference counting and garbage collection in CPython. Release external resources explicitly with context managers.",
 "Context Managers":"A context manager defines setup and cleanup around a with block, commonly through __enter__ and __exit__. It helps manage files, locks and other resources.",
 "SQL Basics":"SQL is a language for querying relational databases. Learn SELECT, INSERT, UPDATE, DELETE, WHERE, ORDER BY and JOIN, and parameterize values.",
 "Database Connection":"A database connection manages communication with a database. Close it or use a context manager, handle failures and keep credentials out of source code.",
 "SQL Queries":"SQL queries retrieve or change database records. Use placeholders for user-supplied values to prevent SQL injection; never build a query by concatenating raw input.",
 "HTTP Requests":"HTTP requests send a method, URL, headers and sometimes a body to a server. Check timeouts, status codes and response content before trusting the result.",
 "API Authentication":"API authentication proves which client is making a request, often with a token or key. Store secrets outside source control and never print them in logs.",
 "Logging":"Logging records program events at levels such as DEBUG, INFO, WARNING and ERROR. Use the logging module instead of scattered print statements in larger programs.",
 "PEP 8":"PEP 8 is Python's style guide. It recommends readable naming, consistent indentation and whitespace; consistency matters more than arguing over minor preferences.",
 "Git & GitHub":"Git tracks changes to files over time; GitHub hosts repositories and collaboration workflows. Commit focused changes and never commit passwords, tokens or private keys.",
 "Password Strength Checker":"A password strength checker can flag short or predictable passwords and encourage long unique passphrases. Do not store submitted passwords; use local sample inputs for practice.",
 "Web Scraper":"A web scraper extracts information from web pages. Respect site terms, robots guidance, rate limits and privacy; prefer an official API when one exists.",
 "Network Scanner":"A network scanner inventories services in a defined, authorized lab. Restrict targets and rate, document permission, and never scan public systems without explicit authorization."
 });

 Object.assign(notes, {
 "Docstrings":"A docstring is a string literal placed as the first statement in a module, class or function. Python exposes it through the object's __doc__ attribute, and tools such as help() use it. Use triple quotes and describe purpose, parameters, return values and important exceptions.",
 "Keyword-only Arguments":"Keyword-only parameters appear after * in a function signature and must be passed by name. They make calls clearer and prevent accidental argument-order mistakes.",
 "Closures":"A closure is an inner function that remembers variables from its enclosing function even after that outer function has returned. Closures are useful for small stateful function factories and decorators.",
 "Yield From":"yield from delegates iteration to another iterable or generator. It can simplify generator code and forwards values from the delegated iterator.",
 "Walrus Operator":"The assignment expression := assigns a value as part of a larger expression. Use it sparingly when it improves clarity, and remember it requires Python 3.8 or newer.",
 "Environment Variables":"Environment variables provide configuration to a process without hard-coding values in source code. Use os.environ or os.getenv(), validate required settings and never expose secret values in logs."
 });


 Object.assign(notes, {
 "Introduction to Python":"Python is a general-purpose programming language known for readable syntax. It is used for automation, web development, data work, testing and defensive security tools. A Python script is a text file commonly saved with the .py extension.",
 "Python Syntax":"Syntax is the set of rules that describes how Python code is written. Python uses indentation to group blocks, a colon after statements such as if and def, and case-sensitive names.",
 "Numbers (int, float, complex)":"int represents whole numbers, float represents numbers with a decimal point, and complex represents numbers with real and imaginary parts. Use int() or float() to convert compatible values and be aware that floating-point arithmetic can have rounding effects.",
 "Nested Lists":"A nested list contains other lists as its elements. Use two indexes such as matrix[0][1] to access an item in the first inner list; check the dimensions before indexing.",
 "Nested Dictionaries":"A nested dictionary stores dictionaries inside dictionaries. Chain keys carefully or use get() at each level when a key may be missing.",
 "Unpacking":"Unpacking assigns items from an iterable to multiple names in one statement. The number of targets must match the values unless starred unpacking is used.",
 "File Handling":"File handling lets a program read and write persistent data. Use pathlib for paths and with open(...) so files close automatically, choose an explicit encoding for text, and avoid overwriting important data.",
 "Open()":"open() returns a file object. Common modes include 'r' for reading, 'w' for replacing or creating, 'a' for appending and 'x' for exclusive creation; use encoding='utf-8' for text.",
 "Read()":"read() returns file content as a string in text mode or bytes in binary mode. For large files, process smaller chunks or iterate over lines instead of loading everything at once.",
 "Readline()":"readline() reads the next line from a file, including its newline character when present. Repeated calls advance through the file.",
 "Readlines()":"readlines() reads the remaining lines into a list. It is convenient for small files but can use substantial memory for large files.",
 "Write()":"write() writes text or bytes to a file and returns the number of units written. The file must be opened in a compatible mode; writing does not automatically add a newline.",
 "Append()":"Append mode ('a') writes new content at the end of a file without replacing existing content. It creates the file if it does not exist.",
 "Close()":"close() releases a file object's resources and flushes buffered output. Prefer a with block so cleanup still happens when an exception occurs.",
 "With Statement":"with uses a context manager to manage setup and cleanup. For files, it closes the file automatically when the indented block ends, including when an error occurs.",
 "CSV Files":"CSV stores tabular data as rows and columns in text form. Use the csv module rather than splitting on commas manually, because quoted fields can contain commas and newlines.",
 "JSON Files":"JSON is a text format for structured values such as objects, arrays, strings and numbers. Python's json.load()/dump() work with files, while loads()/dumps() work with strings; validate data after loading.",
 "Binary Files":"Binary files store bytes rather than decoded text. Open them with modes such as 'rb' and 'wb'; do not apply text encoding to arbitrary binary data.",
 "pathlib Module":"pathlib provides object-oriented filesystem paths. Path objects support joining paths, checking existence, reading and writing text, and iterating through directories.",
 "Custom Exceptions":"A custom exception is a class derived from Exception that represents an application-specific failure. Give it a clear name and raise it when a caller can take a meaningful action.",
 "Assertions":"assert checks an assumption during development and raises AssertionError if it is false. Do not use assert for validating untrusted input or enforcing security because optimization can disable assertions.",
 "Methods":"A method is a function defined inside a class. Instance methods receive the instance as self by convention and can read or update that object's attributes.",
 "Class Methods":"A class method uses @classmethod and receives the class as cls. It is often used for alternative constructors or behaviour that operates on class-level state.",
 "Static Methods":"A static method uses @staticmethod and receives no automatic self or cls argument. Use it for a related utility that does not need instance or class state.",
 "Packages":"A package groups related Python modules in a directory structure. It helps organize larger programs into clear, reusable parts.",
 "Import":"import loads a module and makes its names available. Prefer explicit imports and avoid naming your own files after standard-library modules such as json.py or random.py.",
 "Requests Library":"The third-party requests library sends HTTP requests. Set timeouts, check status codes, handle network exceptions and validate response data; never disable TLS verification to silence certificate errors.",
 "HTTP Security":"HTTP security includes validating input, using HTTPS, protecting authentication tokens, setting appropriate headers and handling errors without leaking sensitive information.",
 "Basic Malware Analysis":"Basic malware analysis should be performed only with authorized sample files in an isolated, disposable environment. Begin with safe static observations such as file type and hashes; do not execute unknown samples on your everyday device.",
 "Secure Coding":"Secure coding reduces vulnerabilities through input validation, least privilege, safe defaults, dependency updates and careful error handling. Treat external data as untrusted and avoid exposing secrets.",
 "Vulnerability Assessment":"A vulnerability assessment identifies and prioritizes weaknesses within an explicitly authorized scope. Record assets, permission, evidence, impact and remediation; do not exploit systems outside the approved lab.",
 "Ethical Hacking Automation":"Python can automate repetitive checks in an approved lab, but automation must follow written scope, rate limits and safety rules. Start with read-only checks and preserve logs.",
 "Calculator":"A calculator project accepts two numbers and an operation, validates the input and returns a result. Handle division by zero and invalid operators clearly.",
 "Number Guessing Game":"A number guessing game selects a secret value and gives the player feedback after each guess. Practise loops, comparisons, input conversion and attempt limits.",
 "To-Do List":"A to-do list stores tasks, displays them and lets the user add, complete or remove items. Begin with an in-memory list before adding file persistence.",
 "Password Generator":"A password generator creates random passwords for user-controlled accounts. Use the secrets module for security-sensitive randomness and never print or store generated passwords in shared logs.",
 "Student Management System":"A student management project stores sample student records and supports adding, searching and updating them. Validate fields and use a dictionary or a small SQLite database.",
 "File Organizer":"A file organizer sorts files by type into folders. Test first on a temporary sample directory, preview planned moves and never overwrite existing files without an explicit policy."
 Object.assign(notes, {
 "Introduction to Python":"Python is a general-purpose programming language known for readable syntax. It is used for automation, web services, data work, testing and defensive security tools. Start by writing small scripts and reading the output.",
 "Installing Python":"Install Python from the official distribution for your operating system, then verify it with python --version (or python3 --version). Use a virtual environment for each project and avoid changing system Python files.",
 "Python IDE / Code Editor":"A code editor helps you write, navigate and debug source files. Save a file with a .py extension and learn to run it explicitly from a terminal.",
 "Python Syntax":"Syntax is the set of rules that makes Python code valid. Statements, names, colons, quotes and indentation matter; read SyntaxError messages carefully and fix the first reported issue.",
 "Variables":"A variable name refers to a value. Assignment uses one equals sign (=), while == compares values. Choose descriptive names such as student_age.",
 "Constants":"Python has no enforced constant keyword. By convention, uppercase names such as MAX_ATTEMPTS signal values that should not be reassigned.",
 "Data Types":"A data type describes what a value represents and which operations are supported. Common built-ins include int, float, str, bool, list, tuple, dict, set and NoneType; inspect a value with type().",
 "Numbers (int, float, complex)":"int represents whole numbers, float represents floating-point values, and complex represents numbers with real and imaginary parts. Floating-point arithmetic can have rounding effects.",
 "Strings (str)":"A string is immutable text written with quotes. Access characters by index, combine text with f-strings, and use methods such as strip(), lower() and replace() to create transformed strings.",
 "Booleans (bool)":"Boolean values are True and False and are used in conditions. Comparisons produce booleans; empty strings and zero are falsey, while non-empty strings are truthy.",
 "If Statement":"An if statement runs its indented block only when its condition is true. The colon begins the block and consistent indentation defines which statements belong to it.",
 "If-Else":"if-else chooses between two paths: the if block runs when the condition is true, otherwise the else block runs. Keep each branch focused on one clear outcome.",
 "If-Elif-Else":"Use elif to test additional conditions in order. Python runs the first matching branch and skips the remaining branches; place more specific conditions before broader ones.",
 "Nested If":"A nested if is an if statement inside another conditional block. Use it when a second decision depends on the first, but consider combining conditions when that improves readability."
 });
 });

 const note=notes[item.title] || item.title+" is part of "+item.levelName+". "+descriptions[idx]+" Study its purpose, the inputs it accepts, the result or behaviour it produces, and how it interacts with nearby Python concepts. Compare it with similar tools before choosing it in a program.";
 const blocks=[
 ["Detailed explanation",note],
 ["Why this topic matters","You will meet this concept when building real Python programs. Learn the vocabulary, read the example line by line, predict what happens, then change one part and run it again."],
 ["Learning objective",objectives[idx]],
 ["Common mistakes to avoid","Check spelling and capitalization, keep indentation consistent, use values of the expected type, and test both normal and boundary cases. Read the full error message instead of guessing."]
 ];
 blocks.forEach(([title,body])=>{const sh=document.createElement("h4");sh.textContent=title;const p=document.createElement("p");p.textContent=body;detail.append(sh,p);});
 const sh=document.createElement("h4");sh.textContent="Example code"; const examples = {
 "For Loop":"for number in range(1, 4):\n    print(number)",
 "While Loop":"count = 1\nwhile count <= 3:\n    print(count)\n    count += 1",
 "Break":"for number in range(1, 6):\n    if number == 3:\n        break\n    print(number)",
 "Continue":"for number in range(1, 5):\n    if number == 2:\n        continue\n    print(number)",
 "Pass":"for _ in range(2):\n    pass  # placeholder for future work",
 "List Comprehension":"squares = [number ** 2 for number in range(1, 5)]\nprint(squares)",
 "Match-Case":"command = 'start'\nmatch command:\n    case 'start':\n        print('Starting')\n    case _:\n        print('Unknown command')",
 "Functions":"def greet(name):\n    return f'Hello, {name}'\n\nprint(greet('Mamun'))",
 "Lambda Functions":"double = lambda number: number * 2\nprint(double(5))",
 "Lists":"tools = ['Python', 'Git']\ntools.append('Linux')\nprint(tools)",
 "Tuples":"coordinates = (10, 20)\nprint(coordinates[0])",
 "Sets":"unique_numbers = {1, 2, 2, 3}\nprint(unique_numbers)",
 "Dictionaries":"student = {'name': 'Mamun', 'level': 'Beginner'}\nprint(student.get('name'))",
 "Slicing":"language = 'Python'\nprint(language[0:3])",
 "Indexing":"items = ['first', 'second', 'third']\nprint(items[0])\nprint(items[-1])",
 "JSON Files":"import json\nrecord = {'name': 'Mamun'}\ntext = json.dumps(record)\nprint(json.loads(text))",
 "CSV Files":"import csv\nfrom io import StringIO\nfile = StringIO('name,age\\nMamun,25\\n')\nfor row in csv.DictReader(file):\n    print(row['name'])",
 "SQLite":"import sqlite3\nconnection = sqlite3.connect(':memory:')\nconnection.execute('CREATE TABLE notes (text TEXT)')\nconnection.execute('INSERT INTO notes VALUES (?)', ('Learn Python',))\nprint(connection.execute('SELECT text FROM notes').fetchone())\nconnection.close()",
 "Regular Expressions (Regex)":"import re\ntext = 'Lab ID: 204'\nmatch = re.search(r'\\d+', text)\nprint(match.group() if match else 'No number')",
 "Hashing":"import hashlib\ndata = b'practice sample'\nprint(hashlib.sha256(data).hexdigest())",
 "Password Strength Checker":"password = 'sample-passphrase-only'\nscore = len(password) >= 14\nprint('Long enough' if score else 'Try a longer passphrase')",
 "File Integrity Checker":"from pathlib import Path\nimport hashlib\npath = Path('sample.txt')\npath.write_text('lab sample', encoding='utf-8')\ndigest = hashlib.sha256(path.read_bytes()).hexdigest()\nprint(digest)",
 "Log Analyzer":"sample_logs = ['INFO startup', 'WARNING disk space', 'ERROR sample failure']\nfor line in sample_logs:\n    if 'ERROR' in line:\n        print(line)",
 "Unit Testing":"def add(a, b):\n    return a + b\n\ndef test_add():\n    assert add(2, 3) == 5\n\ntest_add()\nprint('Test passed')"
 };

 Object.assign(examples, {
 "Docstrings":"def greet(name):\n    \"\"\"Return a friendly greeting for name.\"\"\"\n    return f'Hello, {name}'\n\nprint(greet.__doc__)\nprint(greet('Mamun'))",
 "Keyword-only Arguments":"def create_user(name, *, active=True):\n    return {'name': name, 'active': active}\n\nprint(create_user('Mamun', active=False))",
 "Closures":"def make_multiplier(factor):\n    def multiply(number):\n        return number * factor\n    return multiply\n\ndouble = make_multiplier(2)\nprint(double(5))",
 "Yield From":"def values():\n    yield from [1, 2, 3]\n\nprint(list(values()))",
 "Walrus Operator":"numbers = [1, 2, 3, 4]\nif (count := len(numbers)) > 3:\n    print(f'Count: {count}')",
 "Environment Variables":"import os\n\nos.environ['MCL_MODE'] = 'practice'\nprint(os.getenv('MCL_MODE', 'default'))"
 });


 Object.assign(examples, {
 "Open()":"from pathlib import Path\npath = Path('academy-demo.txt')\nwith path.open('w', encoding='utf-8') as file:\n    file.write('Hello, Mamun!')\nprint(path.read_text(encoding='utf-8'))",
 "Read()":"from io import StringIO\nfile = StringIO('Python Academy')\nprint(file.read())",
 "Write()":"from pathlib import Path\npath = Path('write-demo.txt')\nwith path.open('w', encoding='utf-8') as file:\n    file.write('First safe practice note\\n')\nprint(path.read_text(encoding='utf-8'))",
 "Append()":"from pathlib import Path\npath = Path('append-demo.txt')\nwith path.open('a', encoding='utf-8') as file:\n    file.write('Another practice line\\n')\nprint(path.read_text(encoding='utf-8'))",
 "With Statement":"from io import StringIO\nwith StringIO('line one\\nline two') as file:\n    for line in file:\n        print(line.strip())",
 "Custom Exceptions":"class AgeRangeError(ValueError):\n    pass\n\ndef check_age(age):\n    if not 0 <= age <= 120:\n        raise AgeRangeError('Age is outside the practice range')\n    return age\n\nprint(check_age(25))",
 "Assertions":"def square(number):\n    return number * number\n\nassert square(4) == 16\nprint('Development check passed')",
 "Class Methods":"class Student:\n    school = 'Mamun Cyber Lab'\n    @classmethod\n    def school_name(cls):\n        return cls.school\n\nprint(Student.school_name())",
 "Static Methods":"class Calculator:\n    @staticmethod\n    def add(a, b):\n        return a + b\n\nprint(Calculator.add(2, 3))",
 "Packages":"# Example package layout:\n# mylab/\n#   __init__.py\n#   helpers.py\n# In another file:\n# from mylab.helpers import greet",
 "Import":"import math\nfrom pathlib import Path\nprint(math.sqrt(36))\nprint(Path('.').resolve().name)",
 "Requests Library":"# Install requests in your virtual environment first.\n# This example uses a documentation-safe placeholder endpoint.\nimport requests\nresponse = requests.get('https://example.com', timeout=10)\nprint(response.status_code)",
 "HTTP Security":"# Validate before using untrusted values.\ndef safe_username(value):\n    if not isinstance(value, str):\n        return False\n    return 1 <= len(value) <= 32 and value.isalnum()\n\nprint(safe_username('Mamun25'))",
 "Basic Malware Analysis":"# Safe static analysis of a file you are authorized to inspect.\nfrom pathlib import Path\nimport hashlib\npath = Path('known-sample.txt')\nif path.is_file():\n    print(hashlib.sha256(path.read_bytes()).hexdigest())\nelse:\n    print('Place a harmless lab sample here first.')",
 "Secure Coding":"def divide(a, b):\n    if not isinstance(a, (int, float)) or not isinstance(b, (int, float)):\n        raise TypeError('Numbers are required')\n    if b == 0:\n        raise ValueError('Divisor must not be zero')\n    return a / b\n\nprint(divide(10, 2))",
 "Calculator":"def calculate(a, operator, b):\n    if operator == '+': return a + b\n    if operator == '-': return a - b\n    if operator == '*': return a * b\n    if operator == '/' and b != 0: return a / b\n    raise ValueError('Unsupported operation')\n\nprint(calculate(8, '+', 2))",
 "Number Guessing Game":"secret = 7\nguess = int(input('Guess 1 to 10: '))\nif guess == secret:\n    print('Correct!')\nelif 1 <= guess <= 10:\n    print('Try again next time.')\nelse:\n    print('Choose a number from 1 to 10.')",
 "To-Do List":"tasks = ['Learn variables', 'Practise loops']\ntasks.append('Write a function')\nfor number, task in enumerate(tasks, start=1):\n    print(number, task)",
 "Password Generator":"import secrets\nimport string\nalphabet = string.ascii_letters + string.digits + '!@#$%'\npassword = ''.join(secrets.choice(alphabet) for _ in range(16))\nprint(password)  # Keep this output private.",
 "Student Management System":"students = {}\nstudents['S001'] = {'name': 'Mamun', 'score': 90}\nprint(students.get('S001', {}).get('name', 'Not found'))",
 "File Organizer":"from pathlib import Path\nfolder = Path('sample-files')\nif folder.is_dir():\n    for path in folder.iterdir():\n        if path.is_file():\n            print('Would organize:', path.name)\nelse:\n    print('Create a sample-files folder to practise.')"
 });


 Object.assign(notes, {
 "Installing Python":"Python can be installed from the official Python distribution for your operating system. On Windows, enable the option that adds Python to PATH when available, then verify with python --version. In this browser-based academy, you can still practise without installing anything by using the Python Practice Lab.",
 "Python IDE / Code Editor":"A code editor helps you write and organize source files; an IDE adds features such as running, debugging and project management. Start with a simple editor, save files with the .py extension and run one small script before adding extensions.",
 "Data Types":"Use type(value) to inspect an object's type. int, float, str and bool are common scalar types; list, tuple, set and dict store collections. Choose a type based on the operations and changes your program needs.",
 "Strings (str)":"Strings are immutable, so methods such as upper(), lower(), strip(), replace() and split() return new strings rather than changing the original. Use indexing and slicing to read parts, and f-strings to format values.",
 "Booleans (bool)":"Boolean values are exactly True and False. bool(value) applies truth-value testing: for example, an empty string and zero are false, while a non-empty string is true. Do not confuse the text 'False' with the Boolean False.",
 "Dictionaries":"A dictionary maps unique hashable keys to values. Create one with braces, read with record[key], use get() for optional keys, and loop with for key, value in record.items(). Updating an existing key replaces its value.",
 "Function Parameters":"Parameters are the names in a function definition; arguments are the actual values supplied by a caller. Give parameters meaningful names and keep the function focused on one task.",
 "Arguments":"Arguments are the values passed when a function is called. Python supports positional and keyword arguments; use keyword arguments when they make a call easier to understand.",
 "Default Arguments":"Default values are evaluated once when the function is defined. Avoid mutable defaults such as [] or {}; use None and create a fresh collection inside the function instead.",
 "Inheritance":"A subclass inherits attributes and methods from a parent class. Use super() to call parent behaviour when extending it, and choose inheritance only when the child genuinely is a specialized kind of the parent.",
 "SQLite":"SQLite runs locally and needs no separate database server. Use sqlite3.connect(':memory:') for a temporary practice database, create tables with SQL, and pass user values through ? placeholders rather than joining them into query strings.",
 "CRUD Operations":"CRUD stands for Create, Read, Update and Delete. In SQL these commonly map to INSERT, SELECT, UPDATE and DELETE. Test changes with sample data, use parameter placeholders, and commit transactions when required.",
 "REST API":"A REST API commonly represents resources using URLs and HTTP methods. GET reads, POST creates, PUT/PATCH updates and DELETE removes. A client should set timeouts, check status codes and validate the response schema.",
 "Pytest":"pytest discovers tests commonly named test_*.py or functions named test_*. Keep tests small, use assert for expected results, and run pytest from the project's virtual environment.",
 "Logging":"Use logging.getLogger(__name__) and levels such as debug(), info(), warning() and error(). Do not log passwords, access tokens or private data; log enough context to diagnose a problem without exposing secrets.",
 "Git & GitHub":"A basic Git cycle is status, add, commit and push. Review git diff before committing, write a clear commit message, and keep secrets out of the repository. Git records project history; GitHub hosts and collaborates on repositories."
 });
 Object.assign(examples, {
 "Installing Python":"# Verify the Python interpreter version in a terminal\nimport sys\nprint(sys.version)",
 "Python IDE / Code Editor":"# Save this as hello.py in your editor\nmessage = 'My first saved Python file'\nprint(message)",
 "Data Types":"values = [25, 3.14, 'Python', True, None]\nfor value in values:\n    print(value, '->', type(value).__name__)",
 "Strings (str)":"name = '  mamun cyber lab  '\nclean_name = name.strip().title()\nprint(clean_name)\nprint(f'Welcome to {clean_name}!')",
 "Booleans (bool)":"age = 25\nis_adult = age >= 18\nprint(is_adult)\nprint(bool('Python'), bool(''))",
 "Dictionaries":"student = {'name': 'Mamun', 'age': 25}\nprint(student.get('name', 'Unknown'))\nstudent['course'] = 'Python'\nfor key, value in student.items():\n    print(key, ':', value)",
 "Function Parameters":"def introduce(name, course):\n    return f'{name} is learning {course}.'\n\nprint(introduce('Mamun', 'Python'))",
 "Arguments":"def profile(name, age):\n    print(f'{name} is {age}.')\n\nprofile('Mamun', 25)\nprofile(age=25, name='Mamun')",
 "Default Arguments":"def welcome(name, greeting='Hello'):\n    return f'{greeting}, {name}!'\n\nprint(welcome('Mamun'))\nprint(welcome('Mamun', greeting='Welcome'))",
 "Inheritance":"class LabTool:\n    def __init__(self, name):\n        self.name = name\n\nclass PythonTool(LabTool):\n    def describe(self):\n        return f'{self.name} is ready for Python practice.'\n\nprint(PythonTool('Code editor').describe())",
 "SQLite":"import sqlite3\nwith sqlite3.connect(':memory:') as db:\n    db.execute('CREATE TABLE learners (name TEXT, age INTEGER)')\n    db.execute('INSERT INTO learners VALUES (?, ?)', ('Mamun', 25))\n    row = db.execute('SELECT name, age FROM learners').fetchone()\n    print(row)",
 "CRUD Operations":"import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE notes (id INTEGER PRIMARY KEY, text TEXT)')\ndb.execute('INSERT INTO notes(text) VALUES (?)', ('Learn Python',))\ndb.execute('UPDATE notes SET text = ? WHERE id = ?', ('Practise Python', 1))\nprint(db.execute('SELECT * FROM notes').fetchall())\ndb.close()",
 "REST API":"# Illustrative HTTP client pattern; install requests in your environment first\n# response = requests.get('https://example.com/api/items', timeout=10)\n# response.raise_for_status()\n# data = response.json()\n# Validate data before using it.",
 "Pytest":"# Save in test_math.py and run: pytest -q\ndef add(a, b):\n    return a + b\n\ndef test_add_two_numbers():\n    assert add(2, 3) == 5",
 "Logging":"import logging\nlogging.basicConfig(level=logging.INFO, format='%(levelname)s: %(message)s')\nlogger = logging.getLogger(__name__)\nlogger.info('Python Academy practice started')",
 "Git & GitHub":"# Run these commands in your project folder\n# git status\n# git diff\n# git add app/\n# git commit -m \"Improve Python Academy lessons\"\n# git push"
 Object.assign(examples, {
 "Introduction to Python":"message = 'Hello, Python!'
print(message)",
 "Installing Python":"import sys
print(sys.version)",
 "Python IDE / Code Editor":"# Save this file as hello.py
print('Run this file from your terminal')",
 "Python Syntax":"name = 'Mamun'
if name:
    print(f'Hello, {name}')",
 "Variables":"student_name = 'Mamun'
student_age = 25
print(student_name, student_age)",
 "Constants":"MAX_ATTEMPTS = 5
print(f'Maximum attempts: {MAX_ATTEMPTS}')",
 "Data Types":"values = [25, 3.5, 'Python', True, None]
for value in values:
    print(value, type(value).__name__)",
 "Numbers (int, float, complex)":"whole = 7
price = 2.5
number = 2 + 3j
print(whole, price, number)",
 "Strings (str)":"name = 'Mamun'
print(name.upper())
print(f'Welcome, {name}!')",
 "Booleans (bool)":"is_ready = True
has_error = False
print(is_ready and not has_error)",
 "If Statement":"age = 25
if age >= 18:
    print('Adult')",
 "If-Else":"score = 72
if score >= 50:
    print('Pass')
else:
    print('Try again')",
 "If-Elif-Else":"score = 82
if score >= 80:
    print('Grade A')
elif score >= 60:
    print('Grade B')
else:
    print('Keep practising')",
 "Nested If":"age = 25
has_permission = True
if age >= 18:
    if has_permission:
        print('Access allowed')"
 });
 });
 const practiceByTopic = {
 "Variables":"Create name, age and course variables. Print them in one sentence, then change age and run the code again. Explain the difference between = and ==.",
 "Strings (str)":"Create a sentence with extra spaces. Use strip(), title() and an f-string to display a clean welcome message.",
 "Dictionaries":"Create a learner dictionary with name, age and course. Add one new key, safely read a missing key with get(), and print every key-value pair.",
 "Function Parameters":"Write a function that accepts a learner name and course, returns a sentence, and test it with three different learners.",
 "Default Arguments":"Write a greeting function with a default greeting. Call it once with the default and once with a custom keyword argument.",
 "SQLite":"Create an in-memory SQLite table, insert two fictional learner records with placeholders, and retrieve them with SELECT.",
 "CRUD Operations":"Use a temporary in-memory database to perform INSERT, SELECT, UPDATE and DELETE. Verify the table after each operation.",
 "REST API":"Describe a GET request and a POST request. In a sample client, add a timeout and explain why a response status must be checked.",
 "Pytest":"Write one function and at least two tests: one normal case and one boundary case. Run them with pytest when a local Python environment is available.",
 "Git & GitHub":"Use git status and git diff to inspect a small change, then write a clear commit message. Never add credentials or tokens."
 };
 practice.splice(0, practice.length, ...practice.map((fallback, i) => fallback));

 const pre=document.createElement("pre");pre.className="academy-code";pre.textContent=examples[item.title] || syntax[idx];detail.append(sh,pre);

 const practiceHead=document.createElement("h4");practiceHead.textContent="Practical exercise";const practiceText=document.createElement("p");practiceText.textContent=practice[idx];detail.append(practiceHead,practiceText);
 const specificPractice = practiceByTopic[item.title];
 if (specificPractice) practiceText.textContent = specificPractice;
 const quizHead=document.createElement("h4");quizHead.textContent="Quick knowledge check";detail.append(quizHead);
 const quiz=document.createElement("div");quiz.className="academy-quiz";
 const quizBank = {
 "Comments (#)": ["What does a Python comment do?", ["Runs a command","Adds an explanation that Python ignores","Creates a variable"], 1, "Comments explain code and are not executed."],
 "Indentation": ["What does indentation define in Python?", ["Code blocks","A variable's data type","A comment"], 0, "Indentation groups statements into code blocks."],
 "Print (print())": ["What is print() mainly used for?", ["Get keyboard input","Display output","Create a loop"], 1, "print() displays values in the output."],
 "Input (input())": ["What type does input() return by default?", ["int","bool","str"], 2, "input() returns text; convert it when a number is needed."],
 "Variables": ["Which statement assigns 25 to age?", ["age == 25","age = 25","25 = age"], 1, "A single = assigns a value to a variable."],
 "Type Conversion": ["How can text '42' be converted to an integer?", ["int('42')","str(42)","bool('42')"], 0, "int() converts valid numeric text to an integer."],
 "Comparison Operators": ["What does == check?", ["Assignment","Equality","Identity"], 1, "== compares values for equality; = assigns a value."],
 "Logical Operators": ["Which operator is true only when both conditions are true?", ["or","not","and"], 2, "and requires both conditions to be true."],
 "For Loop": ["What does range(1, 4) produce?", ["1, 2, 3, 4","1, 2, 3","0, 1, 2, 3"], 1, "The stop value 4 is excluded."],
 "While Loop": ["What prevents a while loop from running forever?", ["Never changing the condition","Updating state so the condition can become False","Adding print()"], 1, "Update the loop state so its condition eventually becomes false."],
 "Break": ["What does break do?", ["Skips one iteration","Exits the nearest loop","Restarts the program"], 1, "break exits the nearest enclosing loop."],
 "Continue": ["What does continue do?", ["Ends the loop","Skips to the next iteration","Pauses Python"], 1, "continue skips the rest of the current iteration."],
 "Lists": ["Which statement adds 'Linux' to a list named tools?", ["tools.add('Linux')","tools.append('Linux')","tools.push('Linux')"], 1, "append() adds one item to the end of a list."],
 "Tuples": ["Which description of a tuple is correct?", ["Ordered and immutable","Unordered and mutable","Only stores numbers"], 0, "A tuple is ordered and cannot be changed after creation."],
 "Sets": ["What is a key property of a set?", ["It allows duplicate values","It stores unique values","It uses numeric indexes"], 1, "Sets contain unique hashable values."],
 "Dictionaries": ["How do you safely read a possibly missing key named 'name'?", ["record.get('name')","record.name()","record[?name]"], 0, "get() can return None or a fallback if the key is missing."],
 "Functions": ["What does return do inside a function?", ["Prints automatically","Sends a value back to the caller","Repeats the function"], 1, "return ends the call and provides a result."],
 "Lambda Functions": ["What is a lambda best suited for?", ["A short single-expression function","A complete application","Defining a class"], 0, "lambda creates a small anonymous function with one expression."],
 "JSON Files": ["Which module handles JSON in Python?", ["csv","json","sqlite3"], 1, "The json module encodes and decodes JSON data."],
 "Try": ["Which block handles an exception?", ["try","except","finally"], 1, "except handles an exception raised in the try block."],
 "Classes": ["What is a class?", ["A blueprint for creating objects","A type of loop","A file format"], 0, "A class defines the attributes and behaviour its objects can have."],
 "Virtual Environments": ["Why use a virtual environment?", ["To isolate project dependencies","To encrypt Python files","To speed up every program"], 0, "Virtual environments isolate packages for each project."],
 "SQLite": ["What does sqlite3.connect(':memory:') create?", ["A remote database","An in-memory SQLite database","A CSV file"], 1, "The special :memory: database exists in memory for the connection."],
 "Unit Testing": ["What is the purpose of a unit test?", ["Check a small unit of code automatically","Deploy a website","Install Python"], 0, "Unit tests verify expected behaviour of small pieces of code."],
 "Hashing": ["Which statement about SHA-256 is correct?", ["It is a one-way hash function","It is reversible encryption","It hides a file by renaming it"], 0, "A cryptographic hash is designed to be one-way; it is not encryption."],
 "Password Strength Checker": ["What should a practice password checker do with submitted passwords?", ["Save them for later","Print them to logs","Avoid storing them and assess locally"], 2, "Do not store or log passwords; use safe sample input in a local exercise."],
 "Port Scanning (Authorized Labs)": ["Where may you run a port scan for practice?", ["Any public server","Only systems you own or have explicit permission to test","Random internet addresses"], 1, "Keep scans within an explicitly authorized scope."],
 "Random Module": ["Which module is appropriate for security-sensitive random tokens?", ["random","secrets","math"], 1, "Use secrets for security-sensitive randomness, not random."]
 };

 Object.assign(quizBank, {
 "Docstrings":["Where is a function's docstring stored?",["function.__doc__","function.doc","function.help"],0,"The first string literal in a function body becomes its __doc__ value."],
 "Keyword-only Arguments":["How must a keyword-only parameter be passed?",["By its name","Only by position","It cannot be passed"],0,"A parameter after * in the signature must be supplied by keyword."],
 "Closures":["What does a closure remember?",["Variables from an enclosing scope","Only global variables","The last printed output"],0,"An inner function can retain access to enclosing variables."],
 "Yield From":["What does yield from do?",["Delegates yielding to an iterable or generator","Stops a generator permanently","Converts a list to a tuple"],0,"yield from forwards values from another iterable or generator."],
 "Walrus Operator":["What does := do?",["Assigns within an expression","Compares two values","Defines a function"],0,"The assignment expression operator := both assigns and produces a value."],
 "Environment Variables":["Why use environment variables for configuration?",["To keep configuration outside source code","To make variables permanent in Python","To replace all function arguments"],0,"Environment variables separate runtime configuration from source code; do not log secrets."]
 });


 Object.assign(quizBank, {
 "Open()":["Which file mode replaces an existing file's content?",["'r'","'w'","'a'"],1,"'w' creates or truncates a file; use it carefully."],
 "Read()":["What does read() return in text mode?",["File content as a string","A list of filenames","A file path"],0,"read() returns the remaining text content."],
 "Write()":["What does file.write(text) do?",["Writes text to the file","Deletes the file","Automatically closes the file"],0,"write() writes text to a file opened in a compatible mode."],
 "Append()":["Which mode adds content at the end?",["'w'","'a'","'x'"],1,"Append mode 'a' preserves existing content and adds new content at the end."],
 "With Statement":["Why use with open(...)?",["It closes the file automatically","It encrypts the file","It makes files public"],0,"The context manager handles cleanup even when an exception occurs."],
 "Custom Exceptions":["What should a custom exception usually inherit from?",["Exception","str","list"],0,"Application-specific exceptions normally derive from Exception or a suitable subclass."],
 "Assertions":["Should assert be used to validate untrusted user input?",["Yes, always","No, use explicit validation","Only inside loops"],1,"Assertions can be disabled and are not a security validation mechanism."],
 "Class Methods":["What is passed automatically to a class method?",["cls","self only","No argument"],0,"A class method receives the class as its first argument, conventionally named cls."],
 "Static Methods":["What is special about a static method?",["It receives no automatic self or cls","It can only return strings","It runs before Python starts"],0,"A static method receives no implicit instance or class argument."],
 "Packages":["What is a Python package used for?",["Organizing related modules","Encrypting source code","Replacing all functions"],0,"Packages group modules into a reusable structure."],
 "Import":["What does import math do?",["Makes the math module available","Creates a new Python installation","Runs every file in the folder"],0,"import makes a module's names accessible to your code."],
 "Requests Library":["Why set a timeout on an HTTP request?",["To avoid waiting indefinitely","To hide the URL","To bypass HTTPS"],0,"Timeouts help a program recover from slow or unresponsive services."],
 "HTTP Security":["What should a program do with external input?",["Trust it automatically","Validate it before use","Print it in every log"],1,"External input is untrusted and should be validated for the expected context."],
 "Basic Malware Analysis":["Where should unknown malware samples be examined?",["On your everyday laptop","In an isolated, authorized disposable lab","On a public server"],1,"Use an isolated disposable environment and never execute unknown samples on a daily-use device."],
 "Secure Coding":["Which is a secure coding habit?",["Hard-code credentials","Validate inputs and use safe defaults","Ignore errors"],1,"Validation and safe defaults reduce avoidable security weaknesses."],
 "Calculator":["What should a calculator do when dividing by zero?",["Return a misleading result","Handle the error clearly","Crash without explanation"],1,"Handle division by zero with a clear validation error."],
 "Number Guessing Game":["Which concept repeats guesses until a condition is met?",["A loop","A comment","A module"],0,"A loop can repeat the guessing process until the player succeeds or reaches a limit."],
 "To-Do List":["Which list method adds a task to the end?",["append()","remove()","clear()"],0,"append() adds one new task to the end of a list."],
 "Password Generator":["Which module should generate security-sensitive random choices?",["random","secrets","math"],1,"secrets is designed for security-sensitive random values."],
 "Student Management System":["What is a dictionary useful for in this project?",["Mapping student IDs to records","Changing Python syntax","Scanning a network"],0,"A dictionary can map a unique student ID to that student's record."],
 "File Organizer":["What is a safe first step before moving many files?",["Preview actions on a sample folder","Delete all files first","Run on the whole drive immediately"],0,"Preview and test on a temporary sample directory before making changes."]
 });


 Object.assign(quizBank, {
 "Strings (str)":["Which statement about Python strings is correct?",["Strings can be changed in place","Strings are immutable","Strings only contain letters"],1,"Strings are immutable; methods such as upper() return a new string."],
 "Booleans (bool)":["Which value is the Boolean false?",["'False'","0.0","False"],2,"False is a Boolean value; the string 'False' is text and is truthy."],
 "Dictionaries":["Which expression safely reads an optional name key?",["record.get('name')","record.name","record[?name]"],0,"get() returns a default when the key is absent instead of raising KeyError."],
 "Function Parameters":["In def greet(name), what is name?",["An argument","A parameter","A return value"],1,"name is a parameter in the function definition."],
 "Arguments":["In greet('Mamun'), what is 'Mamun'?",["An argument","A parameter","A decorator"],0,"The supplied value 'Mamun' is an argument."],
 "Default Arguments":["Why avoid a list as a default parameter value?",["It is always empty","The same mutable object can be reused across calls","Lists cannot be parameters"],1,"Default values are created once when the function is defined."],
 "Inheritance":["What does a subclass inherit?",["Only comments","Attributes and methods from its parent","The operating system"],1,"Inheritance lets a child class reuse and extend parent behaviour."],
 "SQLite":["Which Python module provides built-in SQLite support?",["sqlite3","json","pathlib"],0,"sqlite3 is included in the Python standard library."],
 "CRUD Operations":["Which SQL command reads records?",["INSERT","SELECT","DELETE"],1,"SELECT retrieves records from a table."],
 "REST API":["Which HTTP method is commonly used to retrieve a resource?",["GET","DELETE","PATCH"],0,"GET is commonly used to read a resource."],
 "Pytest":["What is a common pytest test function name?",["check_add()","test_add()","run_add()"],1,"pytest discovers functions whose names begin with test_."],
 "Logging":["Which information should never be written to application logs?",["A general startup message","A password or access token","A non-sensitive error code"],1,"Logs should not expose credentials or private information."],
 "Git & GitHub":["Which command shows changed files and the working-tree state?",["git status","git delete","git launch"],0,"git status summarizes staged, unstaged and untracked changes."]
 });

 const quizData=quizBank[item.title];
 const question=document.createElement("p");question.textContent=quizData?quizData[0]:"Which approach is best when learning "+item.title+"?";quiz.append(question);
 const choices=quizData?quizData[1]:["Copy code without understanding it.","Read the example, predict the result, run it, then test a changed input.","Use it on systems or data without checking permission."];
 const correct=quizData?quizData[2]:1;let selected=-1;
 choices.forEach((choice,i)=>{const label=document.createElement("label");label.className="academy-choice";const radio=document.createElement("input");radio.type="radio";radio.name="academy-quiz-"+item.id;radio.value=String(i);radio.addEventListener("change",()=>{selected=i;});label.append(radio,document.createTextNode(choice));quiz.append(label,document.createElement("br"));});
 const check=document.createElement("button");check.type="button";check.className="secondary-button";check.textContent="Check answer";
 const feedback=document.createElement("p");feedback.className="academy-quiz-feedback";feedback.setAttribute("aria-live","polite");
 check.addEventListener("click",()=>{feedback.textContent=selected<0?"Choose an answer first.":selected===correct?"Correct. "+(quizData?quizData[3]:"Understanding and testing the code is the best way to learn."):"Not quite. "+(quizData?quizData[3]:"The best answer is to understand, predict, run and test the example.");feedback.classList.toggle("is-correct",selected===correct);});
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