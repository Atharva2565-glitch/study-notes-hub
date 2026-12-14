/*
 * Study Notes Hub — free BCA notes (C, Java, DBMS, OS, Networks, Python).
 * Searchable topics with copyable code, favorites and reading progress,
 * all persisted in localStorage. Content lives in the SUBJECTS data below.
 */
(function () {
  'use strict';

  var SUBJECTS = [
    {
      id: 'c', name: 'C Programming', icon: '🔵', color: '#2563eb',
      topics: [
        {
          id: 'c-basics', title: 'C Basics & Data Types', mins: 5,
          points: [
            'Program structure: #include headers, main() function, and return 0 at the end — every C program starts execution from main().',
            'Variables: a name given to a memory location by declaring a type first, e.g. int age = 20;',
            'Built-in types: int (integers), float/double (decimals), char (single characters), void (no value). sizeof int is typically 4 bytes.',
            'Format specifiers: %d for int, %f for float, %lf for double, %c for char, %s for strings in printf/scanf.',
            'Input caution: scanf("%d", &x) needs the address (&) — forgetting & is the #1 beginner crash.',
            'Operators: arithmetic (+ - * / %), relational (== != > <), logical (&& || !) and assignment (+=, ++ prefix/postfix differ!).'
          ],
          code: { label: 'main.c — your first program', code: [
            '#include <stdio.h>',
            '',
            'int main() {',
            '    int a = 10, b = 20;',
            '    printf("Sum = %d\\n", a + b);',
            '    return 0;',
            '}'
          ].join('\n') },
          tip: 'Examiners love: "printf vs scanf" and format specifiers per data type. Write 3-4 programs based on each.'
        },
        {
          id: 'c-loops', title: 'Loops & Conditionals', mins: 6,
          points: [
            'if / else if / else chain: checked top to bottom, first true branch runs — conditions are evaluated in order.',
            'switch: cleaner than long if-else chains when one variable is compared against constants; break exits the switch (missing break = fallthrough).',
            'for loop: init; condition; update — best when the iteration count is known beforehand.',
            'while loop: checks condition first (zero iterations possible); do-while checks at the end, so it always runs at least once.',
            'break exits the innermost loop/switch immediately; continue skips to the next iteration of the loop.',
            'Nested loops print patterns: outer loop controls rows, inner loop controls columns — derive inner limit from the outer variable.'
          ],
          code: { label: 'main.c — sum + pattern with loops', code: [
            '#include <stdio.h>',
            '',
            'int main() {',
            '    int i, j, sum = 0;',
            '    for (i = 1; i <= 10; i++) sum += i;',
            '    printf("Sum 1..10 = %d\\n", sum);',
            '',
            '    for (i = 1; i <= 4; i++) {',
            '        for (j = 1; j <= i; j++) printf("*");',
            '        printf("\\n");',
            '    }',
            '    return 0;',
            '}'
          ].join('\n') },
          tip: 'Pattern programs (star triangle, number pyramid) are the most repeated practical questions — master the nested-loop logic, not the output.'
        },
        {
          id: 'c-functions', title: 'Functions & Recursion', mins: 6,
          points: [
            'Function anatomy: declaration (prototype), definition (body), call — declare before use or the compiler guesses wrong.',
            'Parameters vs arguments: parameters are the variables in the definition; arguments are the actual values passed at call time.',
            'Call by value: copies are passed, the caller\u2019s variables never change. Call by reference (pass address &variable) can modify them.',
            'Recursion: a function calling itself needs a base case, or it recurses forever and crashes with stack overflow.',
            'factorial(n) = n * factorial(n-1), with factorial(0) = 1 as the base case — the model example of recursion.',
            'Return values: return sends one value back; void functions return nothing; each recursive call waits on the stack.'
          ],
          code: { label: 'main.c — recursion (factorial)', code: [
            '#include <stdio.h>',
            '',
            'int factorial(int n) {',
            '    if (n == 0) return 1;      // base case',
            '    return n * factorial(n - 1);',
            '}',
            '',
            'int main() {',
            '    printf("5! = %d\\n", factorial(5));',
            '    return 0;',
            '}'
          ].join('\n') },
          tip: 'Any recursion question: write the base case first, then the smaller problem. Draw the call stack for n = 3 in exams.'
        },
        {
          id: 'c-arrays-strings', title: 'Arrays & Strings', mins: 6,
          points: [
            'Array: fixed-size block of same-type elements; a[i] accesses the i-th element (index starts at 0, last valid index is size-1).',
            'Reading n values into an array uses a loop; summing/maximum are the standard traversal patterns.',
            '2D arrays are "array of rows": a[i][j] — initialize with nested braces {{1,2},{3,4}}.',
            'String: a char array ending with the null character \\0. char name[] = "Atharva"; stores 8 chars including \\0.',
            'Key functions: strlen (length), strcpy (copy), strcat (join), strcmp (compare) — from <string.h>.',
            'Common trap: char arrays and pointers — name of an array decays to a pointer to its first element.'
          ],
          code: { label: 'main.c — array sum + string length', code: [
            '#include <stdio.h>',
            '#include <string.h>',
            '',
            'int main() {',
            '    int marks[] = {85, 72, 91, 64};',
            '    int sum = 0;',
            '    for (int i = 0; i < 4; i++) sum += marks[i];',
            '    printf("Total = %d\\n", sum);',
            '',
            '    char name[] = "Atharva";',
            '    printf("Length = %lu\\n", strlen(name));',
            '    return 0;',
            '}'
          ].join('\n') },
          tip: 'String questions in practicals: reverse a string, count vowels, compare two strings — all are one loop + char checks.'
        }
      ]
    },
    {
      id: 'java', name: 'Java Programming', icon: '☕', color: '#b45309',
      topics: [
        {
          id: 'java-oop', title: 'OOP Basics & Constructors', mins: 6,
          points: [
            'Class = blueprint (fields + methods); object = one instance created with new. Many objects can come from one class.',
            'Constructor: same name as the class, no return type, runs automatically on object creation — used to initialize fields.',
            'Default constructor exists only until you write your own; a parameterized constructor replaces it.',
            'this keyword: refers to the current object — disambiguates fields from parameters and enables constructor chaining with this(...).',
            'Access modifiers: private (class only), default (package), protected (+children), public (everywhere) — choose the tightest that works.',
            'Every Java program needs a class with public static void main(String[] args) — static means it runs without an object.'
          ],
          code: { label: 'Student.java — class + constructor', code: [
            'class Student {',
            '    String name;',
            '    int marks;',
            '',
            '    Student(String n, int m) {  // constructor',
            '        this.name = n;',
            '        this.marks = m;',
            '    }',
            '',
            '    void display() {',
            '        System.out.println(name + " scored " + marks);',
            '    }',
            '}',
            '',
            'public class Main {',
            '    public static void main(String[] args) {',
            '        Student s = new Student("Atharva", 85);',
            '        s.display();',
            '    }',
            '}'
          ].join('\n') },
          tip: 'Viva favourite: "this vs static vs constructor" — one line each. Also know: Java has no default parameter values.'
        },
        {
          id: 'java-inheritance', title: 'Inheritance & Polymorphism', mins: 6,
          points: [
            'extends: a subclass inherits fields and methods of the parent — Java has single inheritance for classes (but multiple interfaces).',
            'super: calls the parent constructor/current object — used when the child constructor must run the parent\u2019s first.',
            'Method overriding: same signature in child replaces parent\u2019s version; at runtime the child\u2019s version runs (dynamic dispatch).',
            'Compile-time vs runtime polymorphism: overloading (same name, different parameters) is decided at compile time; overriding at runtime.',
            'final prevents overriding (method/class) or reassignment (variable). abstract classes can\u2019t be instantiated but can force methods via abstract methods.',
            'instanceof checks an object\u2019s actual type at runtime — useful before downcasting.'
          ],
          code: { label: 'Shapes.java — overriding', code: [
            'class Shape {',
            '    void draw() { System.out.println("Drawing a shape"); }',
            '}',
            '',
            'class Circle extends Shape {',
            '    @Override',
            '    void draw() { System.out.println("Drawing a circle"); }',
            '}',
            '',
            'public class Main {',
            '    public static void main(String[] args) {',
            '        Shape s = new Circle(); // runtime polymorphism',
            '        s.draw();              // prints circle version',
            '    }',
            '}'
          ].join('\n') },
          tip: 'Draw the object-vs-reference distinction: reference type decides what you CAN call, object type decides WHAT runs.'
        },
        {
          id: 'java-strings', title: 'Strings in Java', mins: 5,
          points: [
            'Strings are immutable objects: every "modification" creates a new String (methods return new objects).',
            'String pool: identical literals share memory; == compares references, .equals() compares contents — always use equals for text.',
            'Useful methods: length(), charAt(i), substring(a,b), toUpperCase(), trim(), replace(), split().',
            'StringBuilder for repeated concatenation in loops — mutable and much faster than + in loops.',
            'charAt(0) gives the first character; indexOf finds positions (-1 when absent).',
            'String s = "Py" + "thon" creates the pooled "Python" — constant folding at compile time.'
          ],
          code: { label: 'Strings.java — basics', code: [
            'public class Main {',
            '    public static void main(String[] args) {',
            '        String name = "Atharva";',
            '        System.out.println(name.length());      // 7',
            '        System.out.println(name.charAt(0));     // A',
            '        System.out.println(name.substring(0, 4)); // Atha',
            '        System.out.println(name.equals("Atharva")); // true',
            '',
            '        StringBuilder sb = new StringBuilder("Hi");',
            '        sb.append(" there");',
            '        sb.reverse();',
            '        System.out.println(sb); // ereht iH',
            '    }',
            '}'
          ].join('\n') },
          tip: 'Classic viva trap: String a = "hi"; String b = "hi"; a == b is true (pool) but new String("hi") breaks it.'
        },
        {
          id: 'java-exceptions', title: 'Exceptions & Collections', mins: 6,
          points: [
            'Exception: an object describing an abnormal event; the JVM unwinds the call stack until a catch matches or the program exits.',
            'try-catch-finally: try holds risky code, catch handles, finally always runs (cleanup) — multiple catch blocks + multi-catch with | are allowed.',
            'Checked exceptions (IOException) must be caught or declared with throws; unchecked (NullPointerException) are RuntimeExceptions.',
            'throw creates an exception manually; throws declares it in the method signature for the caller.',
            'ArrayList<E>: resizable array — add/get/set/remove/size; generics <E> enforce element types at compile time.',
            'HashMap stores key→value pairs (unique keys); HashSet stores unique elements with fast lookup.'
          ],
          code: { label: 'Collections.java — ArrayList + try-catch', code: [
            'import java.util.ArrayList;',
            '',
            'public class Main {',
            '    public static void main(String[] args) {',
            '        ArrayList<String> skills = new ArrayList<>();',
            '        skills.add("Java");',
            '        skills.add("Python");',
            '',
            '        try {',
            '            System.out.println(skills.get(5));',
            '        } catch (IndexOutOfBoundsException e) {',
            '            System.out.println("No such index! Size = " + skills.size());',
            '        }',
            '    }',
            '}'
          ].join('\n') },
          tip: 'Know the hierarchy: Throwable → Exception/Error; RuntimeException branches off Exception and needs no declaration.'
        }
      ]
    },
    {
      id: 'dbms', name: 'DBMS & SQL', icon: '🗄️', color: '#0e7490',
      topics: [
        {
          id: 'dbms-er-keys', title: 'ER Model & Keys', mins: 6,
          points: [
            'Entity: a real-world object type (Student); attribute: its property (roll_no, name); weak entity depends on a strong entity for existence.',
            'Primary key: unique + not null identifier for each row — one per table, the table\u2019s identity card.',
            'Foreign key: a column referencing the primary key of another table — enforces referential integrity between tables.',
            'Candidate keys: all minimal unique identifiers; super key: any unique superset; alternate keys: candidates left after picking the primary.',
            'Relationships: one-to-one, one-to-many (the common case) and many-to-many (needs a junction table) with cardinality labels.',
            'Composite key uses 2+ attributes together; a derived attribute (age from birthdate) need not be stored.'
          ],
          code: { label: 'ER-to-tables — primary & foreign keys', code: [
            '-- Student 1 ───< Enroll >─── 1 Course  (many-to-many)',
            '',
            'CREATE TABLE Student (',
            '  roll_no INT PRIMARY KEY,',
            '  name VARCHAR(50) NOT NULL',
            ');',
            '',
            'CREATE TABLE Enroll (',
            '  roll_no INT,',
            '  course_id INT,',
            '  PRIMARY KEY (roll_no, course_id),  -- composite key',
            '  FOREIGN KEY (roll_no) REFERENCES Student(roll_no)',
            ');'
          ].join('\n') },
          tip: 'ER diagram viva: be able to convert a many-to-many relationship into a junction table on the spot.'
        },
        {
          id: 'dbms-sql', title: 'SQL Basics', mins: 7,
          points: [
            'DDL defines structure (CREATE/ALTER/DROP TABLE); DML manipulates data (INSERT/UPDATE/DELETE); SELECT queries data.',
            'SELECT ... WHERE filters rows; ORDER BY sorts; LIMIT caps rows — clause order in a query is FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY (execution order differs from writing order).',
            'Aggregate functions: COUNT, SUM, AVG, MAX, MIN — pairs with GROUP BY; HAVING filters groups (WHERE filters rows before grouping).',
            'JOIN combines tables on a condition: INNER (matching), LEFT (all left rows), RIGHT, FULL OUTER.',
            'Constraints keep data clean: PRIMARY KEY, UNIQUE, NOT NULL, CHECK, DEFAULT, FOREIGN KEY.',
            'UPDATE without WHERE changes every row — the most dangerous SQL mistake; always test with SELECT first.'
          ],
          code: { label: 'queries.sql — SELECT, GROUP BY, JOIN', code: [
            '-- students scoring above 60, best first',
            'SELECT name, marks',
            'FROM Student',
            'WHERE marks > 60',
            'ORDER BY marks DESC;',
            '',
            '-- average marks per course',
            'SELECT course_id, AVG(marks) AS avg_marks',
            'FROM Enroll',
            'GROUP BY course_id',
            'HAVING AVG(marks) > 70;',
            '',
            '-- names with their courses (inner join)',
            'SELECT s.name, c.title',
            'FROM Student s',
            'JOIN Enroll e ON e.roll_no = s.roll_no',
            'JOIN Course c ON c.course_id = e.course_id;'
          ].join('\n') },
          tip: 'HAVING vs WHERE is asked everywhere: WHERE filters rows before grouping, HAVING filters groups after.'
        },
        {
          id: 'dbms-normalization', title: 'Normalization (1NF–3NF)', mins: 6,
          points: [
            'Goal: remove redundancy and update anomalies (insert/update/delete problems) by splitting tables sensibly.',
            '1NF: atomic values only — no lists in a cell, every row identifiable.',
            'Functional dependency X → Y: whenever X repeats, Y is the same. X is a determinant; finding candidate keys starts here.',
            '2NF: in 1NF and no partial dependency — a non-key attribute depends on the whole composite key, not part of it.',
            '3NF: in 2NF and no transitive dependency — non-key attributes depend only on the key, nothing but the key.',
            'Denormalization deliberately re-adds redundancy for read speed — a conscious trade-off, not a mistake.'
          ],
          code: { label: 'example — fixing a 2NF violation', code: [
            '-- BAD: course_name repeats per student row (partial dependency)',
            '-- Enrollment(roll_no, course_id, course_name, marks)',
            '-- course_name depends only on course_id -> move it:',
            '',
            'CREATE TABLE Course (',
            '  course_id INT PRIMARY KEY,',
            '  course_name VARCHAR(50)',
            ');',
            '',
            'CREATE TABLE Enrollment (',
            '  roll_no INT,',
            '  course_id INT,',
            '  marks INT,',
            '  PRIMARY KEY (roll_no, course_id)',
            ');  -- now 2NF/3NF for this fragment'
          ].join('\n') },
          tip: 'Walk the ladder in answers: 0NF → 1NF (atomic) → 2NF (no partial) → 3NF (no transitive). One example per level wins marks.'
        },
        {
          id: 'dbms-transactions', title: 'Transactions & ACID', mins: 5,
          points: [
            'Transaction: a logical unit of work (may be several statements) that must complete fully or not at all.',
            'Atomicity: all-or-nothing — a crash mid-transfer rolls everything back (undo log).',
            'Consistency: a transaction moves the DB from one valid state to another; integrity rules always hold.',
            'Isolation: concurrent transactions don\u2019t see each other\u2019s partial work — prevents dirty/non-repeatable reads and phantoms (isolation levels trade safety for speed).',
            'Durability: once committed, data survives power loss (redo log / WAL).',
            'COMMIT makes changes permanent; ROLLBACK undoes to the last savepoint — until commit, nothing is final.'
          ],
          code: { label: 'transactions.sql — atomic transfer', code: [
            'START TRANSACTION;',
            '',
            'UPDATE Account SET balance = balance - 5000',
            'WHERE acc_no = 101;',
            '',
            'UPDATE Account SET balance = balance + 5000',
            'WHERE acc_no = 102;',
            '',
            'COMMIT;   -- both updates become permanent together',
            '-- ROLLBACK;  -- would undo both if anything failed'
          ].join('\n') },
          tip: 'ACID expansion with one-line examples is the most repeated DBMS theory question — learn A/C/I/D with the bank-transfer story.'
        }
      ]
    },
    {
      id: 'os', name: 'Operating Systems', icon: '🖥️', color: '#7c3aed',
      topics: [
        {
          id: 'os-basics', title: 'OS Basics: Process vs Thread', mins: 5,
          points: [
            'Operating system: the intermediary between users/apps and hardware — manages CPU, memory, files and devices.',
            'Program vs process: a program is code on disk; a process is a running instance with its own memory (code, heap, stack, registers).',
            'Process states: new → ready → running → waiting (I/O) → terminated; the scheduler moves processes between ready and running.',
            'Thread: a lightweight execution unit inside a process — threads of one process share memory, each has its own stack.',
            'Kernel modes: user mode (restricted) vs kernel mode (full hardware access) — system calls are the controlled bridge.',
            'Types: batch, multiprogramming (several jobs in memory), multitasking, multithreading, real-time — know one line on each.'
          ],
          code: { label: 'process state diagram (text form)', code: [
            '  new -> ready -> running --(time slice ends)--> ready',
            '                   |  ^',
            '      (waits I/O)  v  | (I/O completes)',
            '                waiting',
            '                   |',
            '                   v',
            '              terminated',
            '',
            '// PCB (Process Control Block) stores: pid, state,',
            '// program counter, registers, memory limits...'
          ].join('\n') },
          tip: '"Process vs thread" table (memory shared?, creation cost, communication) is a guaranteed 2-3 mark question.'
        },
        {
          id: 'os-scheduling', title: 'CPU Scheduling', mins: 7,
          points: [
            'Scheduling decides which ready process gets the CPU next; metrics: waiting time, turnaround time (completion − arrival), response time.',
            'FCFS: first come, first served — simple, but the convoy effect (one long job blocks short ones) hurts average waiting time.',
            'SJF (shortest job first, non-preemptive) is optimal for average waiting time; SRTF is its preemptive version — needs burst prediction.',
            'Round Robin: each process gets a fixed time quantum in rotation — fair and responsive, but quantum too small = overhead, too big = FCFS.',
            'Priority scheduling risks starvation; aging (gradually raising waiting processes\u2019 priority) fixes it.',
            'In exams: draw the Gantt chart first, then compute waiting = start − arrival for every process, then average.'
          ],
          code: { label: 'example — FCFS Gantt by hand', code: [
            '// Burst times (arrival all at 0): P1=10, P2=5, P3=8',
            '//',
            '// FCFS order P1 -> P2 -> P3:',
            '// | P1 (0-10) | P2 (10-15) | P3 (15-23) |',
            '// Waiting: P1=0, P2=10, P3=15  ->  avg = 8.33',
            '//',
            '// SJF order P2 -> P3 -> P1:',
            '// | P2 (0-5) | P3 (5-13) | P1 (13-23) |',
            '// Waiting: P2=0, P3=5, P1=13  ->  avg = 6.00 (better!)',
            '',
            'int waiting[3] = {0, 10, 15}; // FCFS example above'
          ].join('\n') },
          tip: 'Always state assumptions (all arrive at 0? preemptive?) and show the Gantt chart — examiners award step marks.'
        },
        {
          id: 'os-memory', title: 'Paging & Segmentation', mins: 6,
          points: [
            'Paging: memory split into fixed-size frames; program split into same-size pages — no external fragmentation, simple mapping via page table.',
            'Translation: logical address = (page number, offset); page table gives frame number; physical = frame*pagesize + offset. TLB caches recent translations.',
            'Segmentation: variable-length logical units (code, stack, heap...) — supports sharing/protection naturally but causes external fragmentation.',
            'Internal fragmentation (paging waste inside the last frame) vs external fragmentation (free holes too small to use, fixed by compaction).',
            'Virtual memory: run programs larger than RAM by swapping pages to disk; page fault loads the needed page on demand.',
            'Thrashing: system spends more time paging than executing — fix by adding RAM or reducing multiprogramming degree.'
          ],
          code: { label: 'example — address translation', code: [
            '// Page size 4 KB (2^12), logical address = 8196',
            '// page number = 8196 / 4096 = 2 (offset 4)',
            '// if page 2 maps to frame 7:',
            '// physical address = 7 * 4096 + 4 = 28676',
            '',
            'int pageSize = 4096;',
            'int logical = 8196;',
            'int pageNo = logical / pageSize;   // 2',
            'int offset = logical % pageSize;   // 4',
            'int frameNo = 7;                    // from page table',
            'int physical = frameNo * pageSize + offset; // 28676'
          ].join('\n') },
          tip: 'Numerical on paging translation (page no + offset + frame lookup) is a guaranteed practical-theory crossover question.'
        },
        {
          id: 'os-deadlock', title: 'Deadlocks', mins: 6,
          points: [
            'Deadlock: a set of processes each waits for a resource held by another in the cycle — none can proceed.',
            'Coffman\u2019s 4 conditions (all must hold): mutual exclusion, hold-and-wait, no preemption, circular wait.',
            'Prevention breaks one condition (e.g. order all resource requests globally to break circular wait).',
            'Avoidance (Banker\u2019s algorithm) grants a request only if the system stays in a safe state — every process can still finish.',
            'Safe state vs unsafe state: unsafe does not mean deadlocked, only that deadlock is possible; deadlock detection uses wait-for graphs (cycle = deadlock for single-instance resources).',
            'Recovery: abort/kill a process or preempt its resources and roll it back.'
          ],
          code: { label: 'example — circular wait', code: [
            '// P1 holds Printer, waits for Scanner',
            '// P2 holds Scanner, waits for Printer',
            '//',
            '//   P1 --waits--> Scanner (held by P2)',
            '//   ^                       |',
            '//   |                       v',
            '// Printer (held by P1) <--waits-- P2',
            '//',
            '// Cycle P1 -> P2 -> P1 with all 4 Coffman',
            '// conditions true = deadlock.'
          ].join('\n') },
          tip: 'Draw the wait-for graph for every deadlock numerical — the cycle IS the answer, examiners look for it first.'
        }
      ]
    },
    {
      id: 'cn', name: 'Computer Networks', icon: '🌐', color: '#0891b2',
      topics: [
        {
          id: 'cn-models', title: 'OSI & TCP/IP Models', mins: 6,
          points: [
            'OSI model: 7 layers — Physical, Data Link, Network, Transport, Session, Presentation, Application. Mnemonic: "Please Do Not Throw Sausage Pizza Away".',
            'Each layer adds a header (encapsulation) on the sender side and strips it on the receiver — peer-to-peer conversations between matching layers.',
            'TCP/IP model: 4 layers — Link, Internet, Transport, Application. The real Internet runs on TCP/IP, not the full OSI stack.',
            'Physical layer: bits on media. Data Link: frames, MAC, error detection. Network: routing/IP. Transport: end-to-end (TCP/UDP).',
            'Session (dialog control), Presentation (encryption/compression/format) exist only in OSI — TCP/IP folds them into Application.',
            'Devices by layer: hub (L1), switch (L2), router (L3), gateway (works across layers/models).'
          ],
          code: { label: 'mnemonic — OSI top to bottom', code: [
            'Application   (HTTP, FTP, SMTP)     - data',
            'Presentation  (encryption, format)  - data',
            'Session       (dialog control)      - data',
            'Transport     (TCP / UDP ports)     - segments',
            'Network       (IP routing)          - packets',
            'Data Link     (MAC, frames)         - frames',
            'Physical      (bits on cable/air)   - bits',
            '',
            '// Sender wraps: data -> segment -> packet',
            '// -> frame -> bits. Receiver unwraps in reverse.'
          ].join('\n') },
          tip: '"OSI vs TCP/IP" comparison table (layers, origin, protocols) is asked almost every CN exam — learn it as a table.'
        },
        {
          id: 'cn-ip', title: 'IP Addressing & Subnetting', mins: 7,
          points: [
            'IPv4: 32 bits, written as 4 octets (0-255 each). Classes: A (1-126), B (128-191), C (192-223) by first octet.',
            'Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 — not routable on the public Internet.',
            'Subnet mask separates network vs host bits: 255.255.255.0 = /24 leaves 8 host bits → 256 addresses, 254 usable (network + broadcast reserved).',
            'Quick method: usable hosts = 2^h − 2 where h = host bits; network address = IP AND mask; broadcast = network OR inverted mask.',
            'Default gateways: hosts send off-subnet traffic to the router (gateway) IP — same-subnet traffic goes directly via ARP.',
            'IPv6: 128 bits, 8 hex groups, practically unlimited addresses; notation compresses :: for runs of zeros.'
          ],
          code: { label: 'example — subnetting a /24', code: [
            '// IP 192.168.1.50 with mask 255.255.255.0 (/24)',
            '// Network   : 192.168.1.0',
            '// Broadcast  : 192.168.1.255',
            '// Usable     : .1 to .254  (254 hosts)',
            '// Gateway    : usually .1',
            '',
            '// Need 60 hosts  -> borrow 6 bits -> /26',
            '// 2^6 - 2 = 62 usable hosts',
            '// Subnets: .0-.63, .64-.127, .128-.191, .192-.255'
          ].join('\n') },
          tip: 'Subnetting numericals: always write mask in binary first — counting host bits is where every student loses marks.'
        },
        {
          id: 'cn-media-switching', title: 'Media & Switching', mins: 5,
          points: [
            'Guided media: twisted-pair (cheap, short), coaxial, optical fiber (fastest, long distance, light pulses).',
            'Wireless media: radio, microwave, infrared, satellite — convenience vs interference/range trade-offs.',
            'Circuit switching: dedicated path reserved for the whole session (telephone) — guaranteed bandwidth, wasteful when idle.',
            'Message switching: whole message stored-and-forwarded hop by hop, no reserved path.',
            'Packet switching: messages split into packets, forwarded independently, reassembled at destination — the Internet\u2019s method.',
            'Bandwidth (max data rate) vs throughput (actual achieved) vs latency (delay) — three different exam answers.'
          ],
          code: { label: 'comparison snapshot', code: [
            'Switching     Path reserved?  Delay        Example',
            'Circuit       Yes, whole call  Low after setup  PSTN phone',
            'Message       No               High (store)     Old mail systems',
            'Packet        No               Low-medium       Internet/IP',
            '',
            '// Fiber: light pulses, immune to EMI,',
            '// highest bandwidth — backbone of the Internet.'
          ].join('\n') },
          tip: 'Table format wins: parameter | circuit | packet on rows like resource usage, delay, reliability.'
        },
        {
          id: 'cn-http-dns', title: 'How the Web Works (HTTP & DNS)', mins: 6,
          points: [
            'Typing a URL: browser parses it, DNS resolves the name → IP, TCP connection to port 80/443, then an HTTP request goes out.',
            'DNS resolution order: browser cache → OS cache → recursive resolver → root → TLD → authoritative server (each step cached with a TTL).',
            'HTTP request: method (GET/POST/PUT/DELETE...) + path + headers + optional body; response: status line (200 OK, 404, 500...) + headers + body.',
            'Status code families: 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error.',
            'TCP vs UDP: TCP is connection-oriented, reliable, ordered (web/files); UDP is connectionless, fast, no guarantees (streaming/games/DNS).',
            'HTTPS = HTTP over TLS encryption: certificates verify the server, symmetric keys encrypt the traffic after a handshake. Port 443.'
          ],
          code: { label: 'example — an HTTP exchange', code: [
            'GET /index.html HTTP/1.1',
            'Host: example.com',
            'User-Agent: Mozilla/5.0',
            'Accept: text/html',
            '',
            'HTTP/1.1 200 OK',
            'Content-Type: text/html',
            'Content-Length: 1234',
            '',
            '<html>... response body ...</html>',
            '',
            '// DNS first: example.com -> 93.184.215.14 (A record)'
          ].join('\n') },
          tip: '"What happens when you type a URL?" in 6 steps (parse → DNS → TCP → request → response → render) is the single most repeated CN answer.'
        }
      ]
    },
    {
      id: 'python', name: 'Python Programming', icon: '🐍', color: '#16a34a',
      topics: [
        {
          id: 'py-basics', title: 'Python Basics & Types', mins: 5,
          points: [
            'Dynamic typing: no declarations — x = 5 decides int, x = "hi" decides str; types are checked at runtime.',
            'input() always returns a string — convert with int()/float() before maths: age = int(input("Age: ")).',
            'Core types: int, float, bool, str; type(x) reveals the type; bool is a subtype of int (True == 1).',
            'f-strings embed expressions: f"Marks: {marks}" — the modern way to format output.',
            'Comments start with #; indentation (usually 4 spaces) defines blocks — Python has no braces or semicolons.',
            'Escape sequences: \\n newline, \\t tab, \\\\ backslash; raw strings r"..." keep backslashes literal.'
          ],
          code: { label: 'main.py — basics', code: [
            'name = input("Your name: ")',
            'age = int(input("Your age: "))',
            '',
            'print(f"Hello, {name}!")',
            'print("Next year you will be", age + 1)',
            'print("Type of age:", type(age))'
          ].join('\n') },
          tip: 'input() returning str is THE practical-exam trap — every arithmetic program converts explicitly.'
        },
        {
          id: 'py-loops', title: 'Conditions & Loops', mins: 6,
          points: [
            'if / elif / else: conditions tested top-down; compound conditions use and/or/not like English.',
            'for i in range(start, stop, step): iterates counted sequences; range(5) = 0..4, range(1, 10, 2) = odds.',
            'while condition: repeats while true — increment inside or it never ends; sentinel loops read until a stop value.',
            'break exits the loop, continue skips to the next iteration; else on a loop runs when no break happened — Python-specific quirk.',
            'Iterating strings/lists directly is idiomatic: for ch in "abc", for x in my_list.',
            'enumerate(seq) gives index + value together: for i, x in enumerate(items).'
          ],
          code: { label: 'main.py — loop patterns', code: [
            '# sum of even numbers 1..20',
            'total = 0',
            'for n in range(2, 21, 2):',
            '    total += n',
            'print("Even sum:", total)',
            '',
            '# while pattern (countdown)',
            'count = 3',
            'while count > 0:',
            '    print(count)',
            '    count -= 1',
            'print("Go!")'
          ].join('\n') },
          tip: 'range stop is excluded — half of all loop bugs. Write the sequence out for range(1, 6) before running.'
        },
        {
          id: 'py-collections', title: 'Lists, Tuples & Dictionaries', mins: 6,
          points: [
            'List: ordered, mutable [1, 2, 3] — append/insert/pop/sort methods; slicing list[a:b] copies a sublist.',
            'Tuple: ordered, immutable (1, 2) — use when data must not change; single-element tuple needs a trailing comma (1,).',
            'Dict: key→value mapping {"name": "Atharva"} — access by key, .get() avoids KeyError, .keys()/.values()/.items() iterate.',
            'Set: unordered unique values {1, 2, 2, 3} → {1, 2, 3}; membership tests are very fast.',
            'Comprehensions build collections in one line: [x*x for x in range(5) if x % 2 == 0].',
            'len(), min(), max(), sum() work on any iterable — prefer them over manual loops when possible.'
          ],
          code: { label: 'main.py — collections in action', code: [
            'marks = [85, 72, 91, 64]',
            'marks.append(78)',
            'print("Sorted:", sorted(marks))',
            'print("Topper:", max(marks))',
            '',
            'student = {"name": "Atharva", "course": "BCA"}',
            'student["course"] = "BCA (Hons)"',
            'print(student.get("city", "Sangli"))  # default if missing',
            '',
            'squares = [x * x for x in range(1, 6)]',
            'print(squares)  # [1, 4, 9, 16, 25]'
          ].join('\n') },
          tip: 'List vs tuple vs dict in one table (mutable? ordered? keyed?) — asked in nearly every Python viva.'
        },
        {
          id: 'py-functions', title: 'Functions & Modules', mins: 6,
          points: [
            'def defines a function; return sends a value back — without return it returns None implicitly.',
            'Positional args fill left-to-right; keyword args by name (f(b=2)); default args (def f(x=5)) make parameters optional.',
            '*args collects extra positionals into a tuple; **kwargs collects extra keywords into a dict.',
            'Scope: reading globals is fine, assigning inside a function makes a local — use global only when really needed.',
            'Modules: import math / from math import sqrt; pip installs third-party modules into the environment.',
            'Docstrings docstring before the body — help(f) shows it; __name__ == "__main__" guards runnable scripts.'
          ],
          code: { label: 'main.py — functions', code: [
            'def greet(name, course="BCA"):',
            '    return f"Hello {name}, welcome to {course}!"',
            '',
            'def total(*nums):',
            '    return sum(nums)',
            '',
            'print(greet("Atharva"))',
            'print(greet("Atharva", "MCA"))',
            'print(total(1, 2, 3, 4))  # 10'
          ].join('\n') },
          tip: 'return vs print confusion is the top beginner bug: print shows, return passes the value to the caller.'
        }
      ]
    }
  ];

  /* ---------------- store ---------------- */

  var STORAGE_KEY = 'studyNotesHubV1';

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var p = raw ? JSON.parse(raw) : {};
      return {
        done: p.done && typeof p.done === 'object' ? p.done : {},
        favorites: p.favorites && typeof p.favorites === 'object' ? p.favorites : {},
        subject: typeof p.subject === 'string' ? p.subject : 'all',
        favOnly: !!p.favOnly
      };
    } catch (e) {
      return { done: {}, favorites: {}, subject: 'all', favOnly: false };
    }
  }

  var store = loadStore();
  var activeSubject = store.subject || 'all';
  var openTopicId = null;

  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) { /* private mode */ }
  }

  function $(id) { return document.getElementById(id); }

  var toastTimer = null;
  function showToast(message) {
    var toast = $('toast');
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3200);
  }

  function copyText(text, message) {
    function done() { showToast(message || 'Copied to clipboard.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    ta.remove();
  }

  /* ---------------- lookup helpers ---------------- */

  function allTopics() {
    var out = [];
    SUBJECTS.forEach(function (sub) {
      sub.topics.forEach(function (t) {
        out.push({ subject: sub, topic: t });
      });
    });
    return out;
  }

  function findTopic(id) {
    var found = null;
    allTopics().forEach(function (e) { if (e.topic.id === id) found = e; });
    return found;
  }

  function subjectById(id) {
    return SUBJECTS.find(function (s) { return s.id === id; }) || null;
  }

  function isDone(id) { return !!store.done[id]; }
  function isFav(id) { return !!store.favorites[id]; }

  function subjectDoneCount(sub) {
    return sub.topics.filter(function (t) { return isDone(t.id); }).length;
  }

  /* ---------------- rendering: rail ---------------- */

  function renderSubjects() {
    var wrap = $('subjectList');
    wrap.innerHTML = '';

    function makeButton(id, name, meta, accent, progress) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'subject-btn' + (activeSubject === id ? ' active' : '');
      btn.setAttribute('data-subject', id);
      btn.setAttribute('aria-pressed', activeSubject === id ? 'true' : 'false');
      if (accent) btn.style.setProperty('--accent', accent);

      var title = document.createElement('span');
      title.className = 'subj-name';
      title.textContent = name;
      var metaEl = document.createElement('span');
      metaEl.className = 'subj-meta';
      metaEl.textContent = meta;
      btn.appendChild(title);
      btn.appendChild(metaEl);

      if (progress) {
        var bar = document.createElement('span');
        bar.className = 'subj-progress';
        var fill = document.createElement('span');
        fill.style.width = progress.pct + '%';
        bar.appendChild(fill);
        btn.appendChild(bar);
      }
      btn.addEventListener('click', function () {
        activeSubject = id;
        store.subject = id;
        saveStore();
        closeReader();
        renderSubjects();
        renderTopics();
      });
      return btn;
    }

    var totalDone = allTopics().filter(function (e) { return isDone(e.topic.id); }).length;
    var totalTopics = allTopics().length;
    wrap.appendChild(makeButton(
      'all', '📚 All Subjects', totalTopics + ' topics · ' + totalDone + ' done', '#ea580c',
      { pct: totalTopics ? Math.round((totalDone / totalTopics) * 100) : 0 }
    ));

    SUBJECTS.forEach(function (sub) {
      var doneCount = subjectDoneCount(sub);
      wrap.appendChild(makeButton(
        sub.id,
        sub.icon + ' ' + sub.name,
        sub.topics.length + ' topics · ' + doneCount + ' done',
        sub.color,
        { pct: sub.topics.length ? Math.round((doneCount / sub.topics.length) * 100) : 0 }
      ));
    });

    $('overallProgressFill').style.width = (totalTopics ? (totalDone / totalTopics) * 100 : 0) + '%';
    $('overallProgressText').textContent = totalDone + ' of ' + totalTopics + ' topics done';
  }

  /* ---------------- rendering: topics ---------------- */

  function currentFilter() {
    return {
      subject: activeSubject,
      query: $('searchInput').value.trim().toLowerCase(),
      favOnly: store.favOnly
    };
  }

  function filteredTopics() {
    var f = currentFilter();
    return allTopics().filter(function (e) {
      if (f.subject !== 'all' && e.subject.id !== f.subject) return false;
      if (f.favOnly && !isFav(e.topic.id)) return false;
      if (!f.query) return true;
      var hay = (e.subject.name + ' ' + e.topic.title + ' ' + e.topic.points.join(' ') + ' ' +
        (e.topic.code ? e.topic.code.code : '') + ' ' + e.topic.tip).toLowerCase();
      return hay.indexOf(f.query) !== -1;
    });
  }

  function renderTopics() {
    var list = filteredTopics();
    var grid = $('topicGrid');
    grid.innerHTML = '';

    var f = currentFilter();
    var title = 'All subjects';
    if (f.query) title = 'Results for "' + $('searchInput').value.trim() + '"';
    else if (f.subject !== 'all') {
      var sub = subjectById(f.subject);
      title = sub ? sub.icon + ' ' + sub.name : 'All subjects';
    }
    if (f.favOnly) title += ' · ★ Favorites';
    $('topicsTitle').textContent = title;
    $('topicsCount').textContent = list.length + (list.length === 1 ? ' topic' : ' topics');

    list.forEach(function (e) {
      var card = document.createElement('article');
      card.className = 'topic-card';
      card.style.setProperty('--accent', e.subject.color);
      card.setAttribute('tabindex', '0');
      card.setAttribute('data-topic-id', e.topic.id);
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Open topic: ' + e.topic.title);

      var top = document.createElement('div');
      top.className = 'topic-card-top';
      var badge = document.createElement('span');
      badge.className = 'subject-badge';
      badge.style.background = e.subject.color;
      badge.textContent = e.subject.name;
      var mins = document.createElement('span');
      mins.className = 'topic-mins';
      mins.textContent = e.topic.mins + ' min';
      var favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = 'fav-star-btn' + (isFav(e.topic.id) ? ' active' : '');
      favBtn.textContent = isFav(e.topic.id) ? '★' : '☆';
      favBtn.setAttribute('aria-label', (isFav(e.topic.id) ? 'Remove from' : 'Add to') + ' favorites');
      favBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        toggleFavorite(e.topic.id);
      });
      top.appendChild(badge);
      top.appendChild(mins);
      top.appendChild(favBtn);
      card.appendChild(top);

      var h = document.createElement('h3');
      h.textContent = e.topic.title;
      card.appendChild(h);

      var summary = document.createElement('p');
      summary.className = 'topic-summary';
      summary.textContent = e.topic.points[0] || '';
      card.appendChild(summary);

      var foot = document.createElement('div');
      foot.className = 'topic-card-foot';
      var doneBadge = document.createElement('span');
      doneBadge.className = 'done-badge' + (isDone(e.topic.id) ? ' done' : '');
      doneBadge.textContent = isDone(e.topic.id) ? '✓ Done' : 'Not started';
      var read = document.createElement('span');
      read.className = 'topic-read';
      read.textContent = 'Read →';
      foot.appendChild(doneBadge);
      foot.appendChild(read);
      card.appendChild(foot);

      card.addEventListener('click', function () { openTopic(e.topic.id); });
      card.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openTopic(e.topic.id); }
      });
      grid.appendChild(card);
    });

    $('topicsEmpty').hidden = list.length > 0;
  }

  function toggleFavorite(id) {
    if (store.favorites[id]) delete store.favorites[id];
    else store.favorites[id] = true;
    saveStore();
    renderTopics();
    if (openTopicId === id) syncReaderButtons();
  }

  /* ---------------- reader ---------------- */

  function openTopic(id) {
    var found = findTopic(id);
    if (!found) return;
    openTopicId = id;
    var sub = found.subject;
    var topic = found.topic;

    $('browseView').hidden = true;
    $('readerView').hidden = false;

    var badge = $('readerSubject');
    badge.textContent = sub.icon + ' ' + sub.name;
    badge.style.background = sub.color;
    $('readerMeta').textContent = topic.mins + ' min read';
    $('readerTitle').textContent = topic.title;

    var pointsEl = $('readerPoints');
    pointsEl.innerHTML = '';
    pointsEl.style.setProperty('--accent', sub.color);
    topic.points.forEach(function (point) {
      var li = document.createElement('li');
      var colon = point.indexOf(':');
      if (colon > 0 && colon < 42) {
        var b = document.createElement('b');
        b.textContent = point.slice(0, colon + 1) + ' ';
        li.appendChild(b);
        li.appendChild(document.createTextNode(point.slice(colon + 1).trim()));
      } else {
        li.textContent = point;
      }
      pointsEl.appendChild(li);
    });

    var wrap = $('readerCodeWrap');
    if (topic.code) {
      wrap.hidden = false;
      $('readerCodeLabel').textContent = topic.code.label;
      $('readerCode').textContent = topic.code.code;
    } else {
      wrap.hidden = true;
    }

    var tip = $('readerTip');
    tip.innerHTML = '';
    var tipB = document.createElement('b');
    tipB.textContent = 'Exam tip: ';
    tip.appendChild(tipB);
    tip.appendChild(document.createTextNode(topic.tip));

    syncReaderButtons();
    window.scrollTo({ top: 0 });
  }

  function syncReaderButtons() {
    if (!openTopicId) return;
    var favBtn = $('readerFavBtn');
    var fav = isFav(openTopicId);
    favBtn.textContent = fav ? '★ Favorited' : '☆ Favorite';
    favBtn.classList.toggle('primary', fav);

    var doneBtn = $('readerDoneBtn');
    var done = isDone(openTopicId);
    doneBtn.textContent = done ? '✓ Completed — tap to undo' : 'Mark as done ✓';

    var found = findTopic(openTopicId);
    if (found) {
      var siblings = found.subject.topics;
      var idx = siblings.findIndex(function (t) { return t.id === openTopicId; });
      $('readerPrevBtn').disabled = idx <= 0;
      $('readerNextBtn').disabled = idx >= siblings.length - 1;
    }
  }

  function closeReader() {
    if (!openTopicId) return;
    openTopicId = null;
    $('readerView').hidden = true;
    $('browseView').hidden = false;
    renderSubjects();
    renderTopics();
  }

  $('readerBackBtn').addEventListener('click', closeReader);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openTopicId) closeReader();
  });

  $('readerFavBtn').addEventListener('click', function () {
    if (openTopicId) toggleFavorite(openTopicId);
  });

  $('readerDoneBtn').addEventListener('click', function () {
    if (!openTopicId) return;
    if (store.done[openTopicId]) delete store.done[openTopicId];
    else {
      store.done[openTopicId] = true;
      showToast('Topic marked done 🎉');
    }
    saveStore();
    syncReaderButtons();
    renderSubjects();
  });

  $('readerPrevBtn').addEventListener('click', function () {
    stepTopic(-1);
  });
  $('readerNextBtn').addEventListener('click', function () {
    stepTopic(1);
  });

  function stepTopic(dir) {
    if (!openTopicId) return;
    var found = findTopic(openTopicId);
    if (!found) return;
    var siblings = found.subject.topics;
    var idx = siblings.findIndex(function (t) { return t.id === openTopicId; });
    var next = siblings[idx + dir];
    if (next) openTopic(next.id);
  }

  $('readerPrintBtn').addEventListener('click', function () { window.print(); });

  $('copyCodeBtn').addEventListener('click', function () {
    if (!openTopicId) return;
    var found = findTopic(openTopicId);
    if (found && found.topic.code) copyText(found.topic.code.code, 'Code copied.');
  });

  /* ---------------- search + favorites filter ---------------- */

  $('searchInput').addEventListener('input', function () {
    if (openTopicId) closeReader();
    renderTopics();
  });

  $('favFilterBtn').addEventListener('click', function () {
    store.favOnly = !store.favOnly;
    saveStore();
    this.classList.toggle('active', store.favOnly);
    this.setAttribute('aria-pressed', String(store.favOnly));
    if (openTopicId) closeReader();
    renderTopics();
  });

  $('clearSearchBtn').addEventListener('click', function () {
    $('searchInput').value = '';
    renderTopics();
  });

  /* ---------------- init ---------------- */

  if (activeSubject !== 'all' && !subjectById(activeSubject)) activeSubject = 'all';
  $('favFilterBtn').classList.toggle('active', store.favOnly);
  $('favFilterBtn').setAttribute('aria-pressed', String(store.favOnly));
  renderSubjects();
  renderTopics();

  /* Test/automation hook */
  window.StudyNotes = {
    getState: function () {
      return {
        subject: activeSubject,
        openTopic: openTopicId,
        doneCount: Object.keys(store.done).length,
        favCount: Object.keys(store.favorites).length,
        topicCount: allTopics().length
      };
    }
  };
})();
