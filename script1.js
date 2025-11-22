const questions = {
1: {
"text": "What is an operating system primarily an interface between?",
"options": ["User and computer hardware", "User and computer software only", "CPU and secondary memory", "Monitor and keyboard"],
"correct": "1",
"image": ""
},
2: {
"text": "Which basic task is performed by an operating system?",
"options": ["File management", "Compiling programs", "Designing hardware", "Executing BIOS updates"],
"correct": "1",
"image": ""
},
3: {
"text": "Which of the following is NOT listed as a popular operating system?",
"options": ["Photoshop OS", "Linux", "Windows", "AIX"],
"correct": "1",
"image": ""
},
4: {
"text": "Which of the following is a function of an operating system?",
"options": ["Memory management", "Web browsing", "Typing assistance", "Image editing"],
"correct": "1",
"image": ""
},
5: {
"text": "Which function of the operating system manages the main memory?",
"options": ["Memory management", "File management", "Security management", "Job accounting"],
"correct": "1",
"image": ""
},
6: {
"text": "What is the operating system responsible for in a multiprogramming environment regarding memory?",
"options": ["Deciding which process gets memory and how much", "Designing RAM modules", "Printing memory layout maps", "Managing secondary storage partitions"],
"correct": "1",
"image": ""
},
7: {
"text": "What does the OS do when a process no longer needs memory?",
"options": ["De-allocates memory", "Compresses memory", "Formats memory", "Encrypts memory"],
"correct": "1",
"image": ""
},
8: {
"text": "What is the OS function called that decides which process gets the processor and for how long?",
"options": ["Process scheduling", "Process imaging", "Thread filtering", "Resource mirroring"],
"correct": "1",
"image": ""
},
9: {
"text": "Which component keeps track of the processor and process status?",
"options": ["Traffic controller", "Memory mapper", "File handler", "Boot loader"],
"correct": "1",
"image": ""
},
10: {
"text": "What does the OS do when a process no longer requires the CPU?",
"options": ["De-allocates the processor", "Reformats the CPU", "Overclocks the processor", "Deletes the process history"],
"correct": "1",
"image": ""
},
11: {
"text": "How does an operating system manage device communication?",
"options": ["Via device drivers", "Using compiler modules", "Through BIOS scripting", "By deleting unused drivers"],
"correct": "1",
"image": ""
},
12: {
"text": "Which program keeps track of all devices for the operating system?",
"options": ["I/O controller", "Traffic controller", "Disk scheduler", "Memory registrar"],
"correct": "1",
"image": ""
},
13: {
"text": "What does the OS do when a device is no longer required by a process?",
"options": ["De-allocates the device", "Deletes the device", "Formats the device", "Shuts down the system"],
"correct": "1",
"image": ""
},
14: {
"text": "What is a file system normally organized into for easy navigation?",
"options": ["Directories", "Registers", "Sectors", "Clusters"],
"correct": "1",
"image": ""
},
15: {
"text": "Which activity of the OS involves keeping track of information, location, uses, and status of files?",
"options": ["File management", "Memory allocation", "Boot loading", "Disk formatting"],
"correct": "1",
"image": ""
},
16: {
"text": "What does the operating system do when a user or process no longer needs file-related resources?",
"options": ["De-allocates the resources", "Formats the disk", "Encrypts the file", "Creates backup images"],
"correct": "1",
"image": ""
},
17: {
"text": "Which method is used by an operating system to prevent unauthorized access to programs and data?",
"options": ["Passwords", "Barcodes", "Magnetic strips", "Optical labels"],
"correct": "1",
"image": ""
},
18: {
"text": "What does the OS record to control system performance?",
"options": ["Delays between request and response", "Temperature logs", "Cache hit rate", "Display brightness"],
"correct": "1",
"image": ""
},
19: {
"text": "What does job accounting keep track of?",
"options": ["Time and resources used by various jobs and users", "Power consumption of hardware", "Number of files stored", "CPU voltage levels"],
"correct": "1",
"image": ""
},
20: {
"text": "Which OS activity involves production of dumps, traces, and error messages?",
"options": ["Error detecting aids", "Device allocation", "Memory swapping", "Process logging"],
"correct": "1",
"image": ""
},
21: {
"text": "What does the OS coordinate among users, compilers, interpreters, and assemblers?",
"options": ["Assignment of software resources", "Creation of antivirus logs", "Keyboard mapping", "Hard disk partitioning"],
"correct": "1",
"image": ""
},
22: {
"text": "In a batch operating system, how do users submit their jobs?",
"options": ["On off-line devices like punch cards", "Through touch screens", "Through cloud servers", "Via email"],
"correct": "1",
"image": ""
},
23: {
"text": "In batch operating systems, how are jobs with similar needs executed?",
"options": ["Batched together and run as a group", "Executed one by one immediately", "Sent over the internet", "Encrypted and queued randomly"],
"correct": "1",
"image": ""
},
24: {
"text": "What technique enables many people at various terminals to use a computer system simultaneously?",
"options": ["Time-sharing", "Batching", "Pipelining", "Segmentation"],
"correct": "1",
"image": ""
},
25: {
"text": "Processor time shared among multiple users simultaneously refers to which concept?",
"options": ["Time-sharing", "Disk scheduling", "Demand paging", "Instruction pipelining"],
"correct": "1",
"image": ""
},
26: {
"text": "In multiprogramming, the CPU remains busy because processes alternate between which two states?",
"options": ["CPU time and I/O time", "Ready time and sleep time", "Boot time and shutdown time", "Cache time and buffer time"],
"correct": "1",
"image": ""
},
27: {
"text": "What is achieved in multiprocessing systems?",
"options": ["Parallel computing", "Sequential execution only", "Single-task operations", "Reduced processor count"],
"correct": "1",
"image": ""
},
28: {
"text": "What increases when multiple processors execute multiple processes simultaneously in multiprocessing systems?",
"options": ["Throughput", "Latency", "Fragmentation", "Cache miss rate"],
"correct": "1",
"image": ""
},
29: {
"text": "Distributed systems use multiple central processors to serve what type of applications?",
"options": ["Multiple real-time applications", "Only gaming applications", "Only batch jobs", "Only graphics applications"],
"correct": "1",
"image": ""
},
30: {
"text": "What are distributed systems also referred to as?",
"options": ["Loosely coupled systems", "Tightly bound systems", "Mono-processor systems", "Serial computing systems"],
"correct": "1",
"image": ""
},    31: {
"text": "What is the primary purpose of a network operating system?",
"options": ["To allow shared file and printer access among multiple computers", "To design hardware circuits", "To perform only batch processing", "To monitor CPU temperature"],
"correct": "1",
"image": ""
},
32: {
"text": "A real-time operating system is defined as a system where the response time is:",
"options": ["Very small to control the environment", "Extremely long and delayed", "Only during booting", "Irrelevant for process execution"],
"correct": "1",
"image": ""
},
33: {
"text": "Which type of real-time system guarantees critical tasks complete on time?",
"options": ["Hard real-time system", "Soft real-time system", "Batch processing system", "Multitasking system"],
"correct": "1",
"image": ""
},
34: {
"text": "In hard real-time systems, where is the data mostly stored?",
"options": ["ROM", "Secondary storage", "Cloud storage", "Virtual memory only"],
"correct": "1",
"image": ""
},
35: {
"text": "Which real-time system gives priority to critical tasks but is less restrictive overall?",
"options": ["Soft real-time system", "Hard real-time system", "Batch operating system", "Network operating system"],
"correct": "1",
"image": ""
},
36: {
"text": "Batch processing involves which technique?",
"options": ["Collecting programs and data together before processing starts", "Executing each program immediately", "Running tasks on multiple CPUs simultaneously", "Storing files in ROM"],
"correct": "1",
"image": ""
},
37: {
"text": "What is multitasking in an operating system?",
"options": ["Executing multiple jobs by switching between them", "Running only one program at a time", "Processing files in batch", "Storing data in firmware"],
"correct": "1",
"image": ""
},
38: {
"text": "In multitasking, a program loaded into memory and executing is called a:",
"options": ["Process", "Thread", "Batch", "Driver"],
"correct": "1",
"image": ""
},
39: {
"text": "What does spooling refer to in operating systems?",
"options": ["Putting data of various I/O jobs in a buffer", "Storing CPU instructions in ROM", "Executing batch jobs sequentially", "Updating middleware software"],
"correct": "1",
"image": ""
},
40: {
"text": "What is the process of loading the operating system when the computer starts called?",
"options": ["Booting", "Spooling", "Multitasking", "Middleware"],
"correct": "1",
"image": ""
},
41: {
"text": "Turning ON a computer from an OFF position is known as:",
"options": ["Cold Boot", "Warm Boot", "Soft Boot", "Hard Boot"],
"correct": "1",
"image": ""
},
42: {
"text": "Restarting a computer from a powerless state is called:",
"options": ["Warm Boot", "Cold Boot", "Batch Boot", "Network Boot"],
"correct": "1",
"image": ""
},
43: {
"text": "Firmware is best described as:",
"options": ["Software written to a hardware device", "Temporary RAM data", "File management tool", "Network driver only"],
"correct": "1",
"image": ""
},
44: {
"text": "Middleware is:",
"options": ["A software layer between applications and operating systems", "A type of firmware", "A batch processing tool", "A hardware component"],
"correct": "1",
"image": ""
},

};

