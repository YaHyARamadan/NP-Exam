// ==================== DATA ====================
let currentUser = {};
let currentSubject = "";
let currentSubjectId = "";
let currentQuestionIndex = 0;
let userAnswers = [];
let currentQuestions = [];

const subjectImages = {
  np: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
  se: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
  cs: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=400&fit=crop",
  c3: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop",
  es: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
  ds: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
  mp: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
  cpp: "https://images.unsplash.com/photo-1515879218367-8466d910auj7?w=600&h=400&fit=crop",
  algo: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&h=400&fit=crop",
};

const subjectsData = {
  network: [
    { id: "np", name: "Network Programming", icon: "🌐", date: "Mon 1/6/2026 - 2 Hours", hasQuestions: true },
    { id: "se", name: "Software Engineering", icon: "⚙️", date: "Thu 4/6/2026 - 2 Hours", hasQuestions: false },
    { id: "cs", name: "CCNA Security", icon: "🔒", date: "Mon 8/6/2026 - 2 Hours", hasQuestions: false },
    { id: "c3", name: "CCNA 3", icon: "📡", date: "Thu 11/6/2026 - 2 Hours", hasQuestions: false },
    { id: "es", name: "Embedded System", icon: "🔧", date: "Mon 15/6/2026 - 2 Hours", hasQuestions: false },
    { id: "ds", name: "Distributed System", icon: "🖥️", date: "Thu 18/6/2026 - 2 Hours", hasQuestions: false },
  ],
  software: [
    { id: "np", name: "Network Programming", icon: "🌐", date: "Mon 1/6/2026 - 2 Hours", hasQuestions: true },
    { id: "se", name: "Software Engineering", icon: "⚙️", date: "Thu 4/6/2026 - 2 Hours", hasQuestions: false },
    { id: "mp", name: "Mobile Programming", icon: "📱", date: "Mon 8/6/2026 - 2 Hours", hasQuestions: false },
    { id: "cpp", name: "Advanced C++", icon: "💻", date: "Thu 11/6/2026 - 2 Hours", hasQuestions: false },
    { id: "es", name: "Embedded System", icon: "🔧", date: "Mon 15/6/2026 - 2 Hours", hasQuestions: false },
    { id: "algo", name: "Algorithms", icon: "🧮", date: "Thu 18/6/2026 - 2 Hours", hasQuestions: false },
  ],
};

// ==================== ALL QUESTIONS ====================
const questionsDB = {
  np: [
    // ========================================
    // TUTORIAL 1: Introduction to NP
    // ========================================
    { type: "mcq", question: "Network programming mainly focuses on:", options: ["Hardware design", "Writing standalone programs", "Communication between programs over a network", "Database management"], answer: 2 },
    { type: "mcq", question: "A computer network consists of:", options: ["Devices only", "Data only", "Devices + Connection + Data", "Internet only"], answer: 2 },
    { type: "mcq", question: "In Client–Server architecture, who provides the service?", options: ["Client", "Switch", "Router", "Server"], answer: 3 },
    { type: "mcq", question: "Which application uses Client–Server architecture?", options: ["Torrent", "Web browsing", "Blockchain", "P2P file sharing"], answer: 1 },
    { type: "mcq", question: "What is a disadvantage of Client–Server architecture?", options: ["No control", "High security", "Server failure affects clients", "Difficult communication"], answer: 2 },
    { type: "mcq", question: "What is a key advantage of Client–Server architecture?", options: ["No central control", "Easy management", "No server required", "Each node is equal"], answer: 1 },
    { type: "mcq", question: "Which statement about Peer-to-Peer (P2P) networks is TRUE?", options: ["There is one central server", "Nodes cannot share resources", "Each node can act as both client and server", "Security is always high"], answer: 2 },
    { type: "mcq", question: "Which architecture uses centralized control?", options: ["Peer-to-Peer", "Client–Server", "Hybrid Mesh", "Ad-hoc"], answer: 1 },
    { type: "mcq", question: "In Client–Server architecture, the client:", options: ["Provides resources", "Requests services", "Controls the network", "Manages security"], answer: 1 },
    { type: "mcq", question: "Which of the following is a common use of P2P?", options: ["Database servers", "Web hosting", "File sharing systems", "Email servers"], answer: 2 },
    { type: "mcq", question: "A port number is used to:", options: ["Identify a computer", "Identify a service on a computer", "Identify a protocol", "Identify a cable"], answer: 1 },
    { type: "mcq", question: "A socket is defined as:", options: ["Port only", "IP address only", "IP address + Port number", "MAC address"], answer: 2 },
    { type: "mcq", question: "Ports in the range 1-1023 are reserved for:", options: ["Custom applications", "Temporary connections", "Standard network services", "Gaming applications"], answer: 2 },
    { type: "mcq", question: "Valid port numbers range from:", options: ["0–1023", "1–65535", "100–500", "1–1024"], answer: 1 },
    { type: "mcq", question: "Which port is commonly used for HTTPS?", options: ["21", "25", "80", "443"], answer: 3 },

    { type: "tf", question: "Network programming allows applications to communicate over a network.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "A computer network consists only of devices.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Client–Server architecture has centralized control.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "In Client–Server architecture, clients provide services to the server.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Client–Server architecture has no central control.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "In P2P architecture, each node can act as both client and server.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "P2P architecture has no central server.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "P2P architecture has equal nodes.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Server failure may affect all clients in Client–Server architecture.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "P2P networks are easier to manage than Client–Server networks.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "A port number identifies a service on a computer.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "A socket identifies a unique connection.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "A socket is defined as IP address + Port number.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Ports in the range 1–1023 are used for custom applications.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Port 443 is used for HTTPS.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "A single server can run multiple services using the same port number.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Ports are physical hardware components inside the computer.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Standard services usually use ports from 1–1023.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Most modern systems may combine Client–Server and P2P approaches.", options: ["True", "False"], answer: 0 },

    // ========================================
    // TUTORIAL 2: OSI Model
    // ========================================
    { type: "mcq", question: "Which organization was assigned the task of creating a standard for network connection by ISO?", options: ["ITU-T", "IEEE", "ANSI", "IETF"], answer: 1 },
    { type: "mcq", question: "The OSI model contains:", options: ["5 layers", "6 layers", "7 layers", "8 layers"], answer: 2 },
    { type: "mcq", question: "Which layer of the OSI model is closest to the end user?", options: ["Session layer", "Presentation layer", "Application layer", "Transport layer"], answer: 2 },
    { type: "mcq", question: "What is the primary function of the Presentation Layer?", options: ["Data Compression", "Data Encryption", "Data Translation", "All of the above"], answer: 3 },
    { type: "mcq", question: "Which layer performs data encryption?", options: ["Network layer", "Presentation layer", "Data link layer", "Physical layer"], answer: 1 },
    { type: "mcq", question: "Which of the following is NOT a function of the Session Layer?", options: ["Authentication", "Data Compression", "Session Synchronization", "Authorization"], answer: 1 },
    { type: "mcq", question: "Which protocol is known as connection-oriented and focuses on reliable data delivery?", options: ["UDP", "TCP", "IP", "FTP"], answer: 1 },
    { type: "mcq", question: "What is the main function of the Network Layer?", options: ["Logical Addressing", "Routing", "Both A and B", "Data Encryption"], answer: 2 },
    { type: "mcq", question: "Which layer is responsible for routing?", options: ["Network layer", "Transport layer", "Session layer", "Application layer"], answer: 0 },
    { type: "mcq", question: "Which layer is responsible for node-to-node delivery of messages?", options: ["Network Layer", "Data Link Layer", "Physical Layer", "Transport Layer"], answer: 1 },
    { type: "mcq", question: "What is added to the data segment at the Data Link Layer to create a frame?", options: ["IP Address", "MAC Address", "Port Number", "Sequence Number"], answer: 1 },
    { type: "mcq", question: "Which layer uses MAC address?", options: ["Transport layer", "Network layer", "Data link layer", "Physical layer"], answer: 2 },
    { type: "mcq", question: "Data Link Layer addressing uses:", options: ["Port number", "MAC address", "IP address", "URL"], answer: 1 },
    { type: "mcq", question: "Which error detection method uses a parity bit to check for errors?", options: ["Checksum", "Cyclic Redundancy Check", "Parity Check", "None of the above"], answer: 2 },
    { type: "mcq", question: "What is the function of the Physical Layer?", options: ["Data Encryption", "Data Compression", "Transferring machine language to signal", "Logical Addressing"], answer: 2 },
    { type: "mcq", question: "The transmission mode where each node can send and receive but not simultaneously is:", options: ["Simplex", "Full duplex", "Half duplex", "Not the above"], answer: 2 },
    { type: "mcq", question: "After data division into segments, each segment has port and sequence numbers. This operation is done by:", options: ["Data transportation", "Data flow rate", "Transport protocol selection", "Data Compression"], answer: 0 },
    { type: "mcq", question: "Which is known as a connectionless system used for streaming?", options: ["UDP", "TCP", "IP", "FTP"], answer: 0 },
    { type: "mcq", question: "The data unit of the transport layer is:", options: ["Packet", "Frame", "Segment", "Bit"], answer: 2 },
    { type: "mcq", question: "Data unit of Network Layer is:", options: ["Frame", "Packet", "Segment", "Bits"], answer: 1 },
    { type: "mcq", question: "The data unit of the physical layer is:", options: ["Frame", "Segment", "Packet", "Bits"], answer: 3 },
    { type: "mcq", question: "Encapsulation means:", options: ["Removing headers", "Adding headers and trailers", "Data compression", "Encryption only"], answer: 1 },
    { type: "mcq", question: "CRC is used for:", options: ["Routing", "Error detection", "Encryption", "Compression"], answer: 1 },
    { type: "mcq", question: "Data at the sender moves from:", options: ["Layer 1 → Layer 7", "Layer 7 → Layer 1", "Layer 3 → Layer 5", "Layer 2 → Layer 6"], answer: 1 },

    { type: "tf", question: "The OSI model consists of seven layers.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Data moves from Layer 1 to Layer 7 at the sender side.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The Application Layer interacts directly with the user.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Application layer is closest to the end user.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Presentation layer performs data encryption.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Session layer controls the dialogue between computers.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Session Layer is responsible for data encryption.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The Transport layer uses port numbers.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Transport Layer is responsible for data segmentation and reassembly.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Network layer uses MAC addresses.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The Network Layer adds MAC addresses to the data segment.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The Data Link layer is responsible for error detection.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Data Link Layer is responsible for error detection and correction.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Physical layer transmits data as signals.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Physical Layer transfers data in electrical, optical, or radio signals.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Encapsulation means removing headers from data.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "CRC is used for error detection.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Checksum divides data into equal subunits.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "UDP is a connection-oriented protocol.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "TCP is reliable and connection-oriented.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "TCP is a connectionless protocol.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "UDP is faster than TCP.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "TCP guarantees ordered delivery of data.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "TCP guarantees delivery of data, but it does not guarantee that data will arrive in the same order it was sent.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Frame is the data unit of Data Link Layer.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Router works at Network Layer.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Parity bit is added in trailer.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Decapsulation happens at receiver side.", options: ["True", "False"], answer: 0 },

    // ========================================
    // TUTORIAL 3: TCP Socket Programming
    // ========================================
    { type: "mcq", question: "TCP is:", options: ["Connectionless", "Connection-oriented", "Faster than UDP", "Unreliable"], answer: 1 },
    { type: "mcq", question: "UDP is:", options: ["Reliable", "Connection-oriented", "Connectionless", "Slower than TCP"], answer: 2 },
    { type: "mcq", question: "UDP is commonly used in:", options: ["File transfer", "Email", "Streaming", "Database systems"], answer: 2 },
    { type: "mcq", question: "TCP guarantees:", options: ["Data loss", "Ordered delivery", "Fast transmission only", "No error checking"], answer: 1 },
    { type: "mcq", question: "Which package is used for network programming in Java?", options: ["java.io", "java.net", "java.util", "java.lang"], answer: 1 },
    { type: "mcq", question: "Which class is used to obtain the IP address?", options: ["Socket", "ServerSocket", "InetAddress", "URL"], answer: 2 },
    { type: "mcq", question: "What is the purpose of the getByName(hostname) method in the InetAddress class?", options: ["To get the local IP address", "To get the IP address of a specified hostname", "To create a socket connection", "To close a socket connection"], answer: 1 },
    { type: "mcq", question: "What does the getLocalHost() method return?", options: ["The port number", "The hostname of the client", "The IP address of the local machine", "The server connection"], answer: 2 },
    { type: "mcq", question: "Which class listens for incoming connections?", options: ["Socket", "ServerSocket", "DatagramSocket", "Scanner"], answer: 1 },
    { type: "mcq", question: "What is the primary purpose of the ServerSocket class in Java?", options: ["To create client-side sockets", "To listen for incoming connections", "To handle DNS queries", "To encrypt data"], answer: 1 },
    { type: "mcq", question: "Which method waits for client connection?", options: ["start()", "connect()", "accept()", "run()"], answer: 2 },
    { type: "mcq", question: "Which method is used to put a server into a waiting state for client connections?", options: ["getInputStream()", "accept()", "getOutputStream()", "close()"], answer: 1 },
    { type: "mcq", question: "Which class creates a TCP client connection?", options: ["ServerSocket", "Socket", "InetAddress", "URL"], answer: 1 },
    { type: "mcq", question: "What is the purpose of the getInputStream() method in the Socket class?", options: ["To send data to the client", "To receive data from the client", "To close the socket", "To establish a connection"], answer: 1 },
    { type: "mcq", question: "Which of the following is used to display the sending data in a TCP socket communication?", options: ["nextLine()", "println()", "accept()", "getLocalHost()"], answer: 1 },
    { type: "mcq", question: "What is the purpose of the close() method in the Socket class?", options: ["To establish a connection", "To send data", "To close the connection", "To listen for incoming connections"], answer: 2 },
    { type: "mcq", question: "Which of the following is true about UDP sockets?", options: ["They are connection-oriented", "They guarantee data delivery", "They are faster than TCP sockets", "They use the ServerSocket class"], answer: 2 },
    { type: "mcq", question: "Which class is commonly used to send data through a socket?", options: ["Scanner", "PrintWriter", "BufferedReader", "FileWriter"], answer: 1 },
    { type: "mcq", question: "Which class is commonly used to read data from a socket?", options: ["Scanner", "PrintWriter", "ServerSocket", "URL"], answer: 0 },

    { type: "tf", question: "The java.net package is used for network programming in Java.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The InetAddress class is used to retrieve IP addresses.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The InetAddress class can be used to retrieve the IP address of the local machine.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The ServerSocket class is used to create client connections.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "TCP sockets are connectionless and do not guarantee data delivery.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The accept() method in the ServerSocket class is used to listen for incoming client connections.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The getOutputStream() method is used to receive data from the client.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The close() method is used to terminate a socket connection.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "UDP sockets are more reliable than TCP sockets.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The getLocalHost() method returns the IP address of the local machine.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The PrintWriter class is used to read data from a socket.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The Scanner class is used to send data in a TCP socket communication.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The application must be running first on the client side before the server side.", options: ["True", "False"], answer: 1 },

    // ========================================
    // TUTORIAL 4: UDP Socket Programming
    // ========================================
    { type: "mcq", question: "What is the primary characteristic of Datagram (UDP) sockets?", options: ["Connection-oriented", "Connectionless", "Reliable", "Slow transmission"], answer: 1 },
    { type: "mcq", question: "Which of the following is true about UDP sockets compared to TCP sockets?", options: ["UDP sockets are slower but more reliable", "UDP sockets maintain a connection throughout the dialogue", "UDP sockets are used for secure data transmission", "UDP sockets are faster but less reliable"], answer: 3 },
    { type: "mcq", question: "What is the first step in setting up a UDP server in Java?", options: ["Create a buffer for incoming datagrams.", "Accept an incoming datagram.", "Retrieve the data from the buffer.", "Create a DatagramSocket object."], answer: 3 },
    { type: "mcq", question: "Which method is used to accept an incoming datagram in a UDP server?", options: ["send()", "receive()", "getAddress()", "close()"], answer: 1 },
    { type: "mcq", question: "What is the purpose of the getAddress() method in a UDP server?", options: ["To retrieve the data from the buffer", "To accept the sender's address from the packet", "To send the response datagram", "To close the DatagramSocket"], answer: 1 },
    { type: "mcq", question: "What is the purpose of the send() method in a UDP client?", options: ["To accept an incoming datagram", "To retrieve the data from the buffer", "To send the datagram message", "To close the DatagramSocket"], answer: 2 },
    { type: "mcq", question: "Which of the following is a step in closing a UDP socket?", options: ["Call the send() method", "Call the receive() method", "Call the close() method", "Call the getAddress() method"], answer: 2 },
    { type: "mcq", question: "Which class sends UDP datagrams?", options: ["ServerSocket", "Socket", "DatagramSocket", "InetAddress"], answer: 2 },
    { type: "mcq", question: "Which class is used to send and receive UDP datagrams in Java?", options: ["ServerSocket", "DatagramSocket", "Socket", "URL"], answer: 1 },
    { type: "mcq", question: "What does a DatagramPacket contain?", options: ["Only IP address", "Only port number", "Data and routing information", "Only hostname"], answer: 2 },
    { type: "mcq", question: "What is the default buffer used to store incoming UDP data?", options: ["byte array", "String", "Scanner", "PrintWriter"], answer: 0 },

    { type: "tf", question: "In UDP communication, a single DatagramSocket can handle multiple clients without creating a separate socket for each one.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "UDP sockets are connection-oriented and maintain a connection throughout the dialogue.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "UDP sockets are faster than TCP sockets but are less reliable.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The receive() method is used to accept an incoming datagram in a UDP server.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The getPort() method is used to retrieve the data from the buffer in a UDP server.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The send() method in a UDP client is used to send the datagram message.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The close() method is used to close a DatagramSocket in both UDP servers and clients.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "UDP sockets are typically used for applications where reliability is more important than speed.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "UDP communication does not require a persistent connection between client and server.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "A DatagramPacket is used to store data and routing information in UDP communication.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The receive() method is used to send datagrams in UDP communication.", options: ["True", "False"], answer: 1 },

    // ========================================
    // TUTORIAL 5: Multithreading
    // ========================================
    { type: "mcq", question: "A thread is:", options: ["Independent program", "Lightweight unit of execution inside a process", "Hardware process", "Network protocol"], answer: 1 },
    { type: "mcq", question: "Why are threads used in servers?", options: ["Increase memory usage", "Handle multiple clients simultaneously", "Reduce server speed", "Stop communication"], answer: 1 },
    { type: "mcq", question: "Which method starts a new thread?", options: ["run()", "start()", "sleep()", "interrupt()"], answer: 1 },
    { type: "mcq", question: "Which method pauses a thread temporarily?", options: ["wait()", "notify()", "sleep()", "run()"], answer: 2 },
    { type: "mcq", question: "Which method breaks a sleeping thread?", options: ["stop()", "interrupt()", "notify()", "close()"], answer: 1 },
    { type: "mcq", question: "What happens when many clients connect to a server simultaneously?", options: ["The server processes them sequentially", "The server must process the needs of several hundred clients simultaneously", "The server stops responding", "The server closes connections"], answer: 1 },
    { type: "mcq", question: "What is the limitation of extending the Thread class in Java?", options: ["It allows multiple inheritance", "It does not support Runnable interface", "Reduces flexibility of thread creation", "Prevents extending another class"], answer: 3 },
    { type: "mcq", question: "What is the main limitation of extending the Thread class?", options: ["Threads cannot run concurrently", "It prevents implementing interfaces", "Java does not support multiple inheritance", "It reduces performance"], answer: 2 },
    { type: "mcq", question: "What happens when run() is called directly?", options: ["New thread created", "Program stops", "Thread sleeps", "Executes in current thread sequentially"], answer: 3 },
    { type: "mcq", question: "What does Runnable represent?", options: ["Thread", "Task to be executed", "Process", "Memory block"], answer: 1 },
    { type: "mcq", question: "Which statement best describes a Runnable in Java?", options: ["It represents a thread", "It represents a task to be executed", "It controls thread scheduling", "It manages memory"], answer: 1 },
    { type: "mcq", question: "Why is implementing Runnable preferred over extending Thread?", options: ["Faster execution", "Better design flexibility", "Supports multiple inheritance", "Avoids multithreading"], answer: 1 },
    { type: "mcq", question: "What is a race condition?", options: ["Threads executing sequentially", "Multiple threads accessing shared data incorrectly", "A thread stopping suddenly", "Memory overflow"], answer: 1 },
    { type: "mcq", question: "What is the purpose of the synchronized keyword in Java?", options: ["Increase speed", "Allow one thread access at a time", "Stop threads", "Prevent waiting"], answer: 1 },
    { type: "mcq", question: "What does the synchronized keyword ensure?", options: ["Faster execution", "Only one thread accesses a critical section at a time", "Threads run in parallel", "Threads terminate automatically"], answer: 1 },
    { type: "mcq", question: "What is the worst-case scenario when using locks in multithreaded programming?", options: ["Faster execution", "Reduced efficiency", "Deadlock", "Increased memory"], answer: 2 },
    { type: "mcq", question: "What is the role of join() method?", options: ["Starts a thread", "Stops a thread", "Waits for a thread to finish", "Synchronizes memory"], answer: 2 },
    { type: "mcq", question: "What is the role of join() in multithreading?", options: ["Starts a thread", "Stops a thread", "Waits for a thread to finish", "Synchronizes memory"], answer: 2 },
    { type: "mcq", question: "What happens if synchronized is removed from shared data?", options: ["Program crashes", "Threads stop", "Output becomes inconsistent", "No change"], answer: 2 },
    { type: "mcq", question: "What is the main idea of the two-stage multithreaded server?", options: ["One thread handles all clients", "Main thread assigns threads to clients", "Clients create threads", "Threads do not interact"], answer: 1 },
    { type: "mcq", question: "What is deadlock?", options: ["Threads running fast", "Threads terminating", "Threads sharing memory", "Threads waiting forever for each other"], answer: 3 },
    { type: "mcq", question: "Which of the following best describes a deadlock?", options: ["Threads executing too fast", "Threads waiting indefinitely for each other", "Threads not starting", "Threads losing data"], answer: 1 },
    { type: "mcq", question: "In a multithreaded server, what is the main benefit?", options: ["Reduced memory usage", "Handling multiple clients simultaneously", "Eliminating synchronization", "Simplifying code"], answer: 1 },
    { type: "mcq", question: "Why might a correct synchronized program still produce incorrect output without join()?", options: ["Threads do not execute", "Threads execute too fast", "Main thread prints result before threads finish", "Synchronization fails"], answer: 2 },

    { type: "tf", question: "A thread is a lightweight unit of execution inside a process.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Threads share the process memory but each thread has its own stack.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The start() method creates a completely new thread and executes the run() method concurrently.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Calling run() creates a new concurrent thread.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The sleep(time_in_milliseconds) method permanently stops a thread.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The interrupt() method breaks a thread from sleeping or waiting state.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Runnable represents the task, while Thread represents the worker.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Java supports multiple inheritance of classes.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Using Runnable allows better flexibility than extending Thread.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "synchronized prevents race conditions.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The synchronized keyword prevents multiple threads from accessing a method simultaneously.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Multithreading eliminates all concurrency problems.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Deadlock is a safe state in multithreading.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "join() ensures the main thread waits for other threads.", options: ["True", "False"], answer: 0 },

    // ========================================
    // TUTORIAL 6: Blocking/Non-Blocking & NIO
    // ========================================
    { type: "mcq", question: "According to the core principle of blocking mode, what occurs when a function is called?", options: ["The function returns immediately", "The program continues executing other tasks", "The program stops and waits until the operation is completely finished", "The system performs asynchronous verification"], answer: 2 },
    { type: "mcq", question: "In blocking mode, the executing thread is:", options: ["Shared across multiple connections", "Completely paused until data is received", "Continuously polling for events", "Dynamically reassigned"], answer: 1 },
    { type: "mcq", question: "The early workaround using InputStream.available() suffered from:", options: ["High throughput", "Efficient multiplexing", "Severe size limitations and massive memory overhead", "Reduced latency"], answer: 2 },
    { type: "mcq", question: "In non-blocking mode, the core principle states that:", options: ["The operation must complete before returning", "The function returns immediately even if the operation is not complete", "The thread is blocked until data arrives", "A new thread is created per request"], answer: 1 },
    { type: "mcq", question: "What does asynchronous verification imply?", options: ["Immediate execution of all operations", "Continuous blocking until completion", "The system checks back later to determine if the operation has completed", "Automatic thread creation"], answer: 2 },
    { type: "mcq", question: "In the comparison between blocking and non-blocking modes, blocking systems:", options: ["Keep the thread alive", "Return immediately", "Pause program execution entirely until data is successfully received", "Use multiplexing"], answer: 2 },
    { type: "mcq", question: "Java NIO introduced:", options: ["Byte-oriented streams", "Thread-per-client model", "Block-oriented channels and buffers", "Blocking-only communication"], answer: 2 },
    { type: "mcq", question: "Channels in Java NIO differ from streams because they:", options: ["Operate on single bytes only", "Are not associated with buffers", "Transfer data in massive blocks using buffers", "Require blocking execution"], answer: 2 },
    { type: "mcq", question: "The concept of multiplexing refers to:", options: ["Assigning one thread per client", "Handling multiple connections simultaneously by a single entity", "Blocking all incoming connections", "Sequential processing of clients"], answer: 1 },
    { type: "mcq", question: "In event registration, channels:", options: ["Actively push data to the selector", "Register the type of event they are interested in", "Create new threads automatically", "Ignore selector mechanisms"], answer: 1 },
    { type: "mcq", question: "How is a ServerSocketChannel object created in Java NIO?", options: ["Using a constructor", "Via the newInstance() method", "Via the static open() method", "By extending the Thread class"], answer: 2 },
    { type: "mcq", question: "Which method must be called to activate non-blocking mode for a ServerSocketChannel?", options: ["setNonBlocking(true)", "configureBlocking(false)", "enableAsync()", "setMode(NON_BLOCKING)"], answer: 1 },
    { type: "mcq", question: "What does SelectionKey.OP_ACCEPT indicate in Java NIO?", options: ["The channel is ready to read data", "The channel is ready to write data", "The server is ready to accept a new client", "The channel has finished its connection process"], answer: 2 },
    { type: "mcq", question: "What is the purpose of the Selector class in Java NIO?", options: ["To create new threads for each client", "To monitor events like new connections and data transmission", "To encrypt data sent over the network", "To allocate memory for buffers"], answer: 1 },
    { type: "mcq", question: "The SelectionKey.OP_READ event means:", options: ["The channel is ready to accept connections", "The channel has physical data available to be read immediately", "The channel is idle", "The server is shutting down"], answer: 1 },
    { type: "mcq", question: "The method selector.select() is used to:", options: ["Allocate buffers", "Wait for channels ready for I/O operations", "Create new channels", "Bind ports"], answer: 1 },

    { type: "tf", question: "In blocking mode, the program stops and waits until the operation is completely finished.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Non-blocking mode forces the thread to pause until completion.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "InputStream.available() provided an efficient high-scale solution.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Java NIO introduced the java.nio package, replacing the underlying I/O mechanism.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Multiplexing eliminates the need for idle, waiting threads.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "Blocking mode allows one single thread to serve many concurrent operations.", options: ["True", "False"], answer: 1 },

    // ========================================
    // TUTORIAL 7: RMI Architecture
    // ========================================
    { type: "mcq", question: "What is the primary purpose of Java RMI?", options: ["To improve single-machine performance", "To enable object-to-object communication between JVMs", "To replace Java serialization", "To create standalone Java applications"], answer: 1 },
    { type: "mcq", question: "Which component acts as the client's proxy in RMI?", options: ["Skeleton", "Remote Reference Layer", "Stub", "Transport Layer"], answer: 2 },
    { type: "mcq", question: "In RMI, the illusion refers to:", options: ["Hiding the server", "Making remote calls appear as local calls", "Removing network communication", "Encrypting data"], answer: 1 },
    { type: "mcq", question: "In RMI, where does the skeleton reside?", options: ["Client-side", "Server-side", "Both client and server", "In the RMI registry"], answer: 1 },
    { type: "mcq", question: "What is the purpose of the RMI registry?", options: ["To compile remote objects", "To serialize method parameters", "To allow the lookup of remote objects by name", "To handle network failures"], answer: 2 },
    { type: "mcq", question: "What is the main role of the Remote Reference Layer (RRL) in RMI?", options: ["Handling graphical user interfaces", "Managing logical communication between client and server", "Storing remote objects permanently", "Compiling Java classes"], answer: 1 },
    { type: "mcq", question: "Which step in the RMI process involves opening a TCP socket and sending data over the network?", options: ["Client Calls", "RRL Encodes", "Transport Sends", "Result Returns"], answer: 2 },
    { type: "mcq", question: "What does marshalling include in addition to serialization?", options: ["Encryption of data", "Compression of files", "Adding method name and parameter information", "Storing data in a database"], answer: 2 },
    { type: "mcq", question: "Which layer is responsible for physical data transmission in RMI?", options: ["Application Layer", "Remote Reference Layer", "Transport Layer", "Registry Layer"], answer: 2 },
    { type: "mcq", question: "Serialization is:", options: ["Adding metadata to data", "Converting object into byte stream", "Sending data over TCP", "Encrypting data"], answer: 1 },
    { type: "mcq", question: "Which step happens first in RMI invocation?", options: ["Transport sends data", "Server executes method", "Client calls a method", "Result returns"], answer: 2 },
    { type: "mcq", question: "What is used to establish reliable communication in RMI?", options: ["UDP", "TCP", "HTTP", "FTP"], answer: 1 },
    { type: "mcq", question: "Where does the actual method execution occur in RMI?", options: ["Client", "Stub", "Server object", "Registry"], answer: 2 },
    { type: "mcq", question: "What happens after the server executes the method in RMI?", options: ["Connection closes", "Result is discarded", "Result is serialized and returned", "Registry updates"], answer: 2 },
    { type: "mcq", question: "The transport layer in RMI is NOT responsible for:", options: ["Sending data", "Receiving data", "Executing methods", "Managing connections"], answer: 2 },
    { type: "mcq", question: "Which component hides network complexity from the client?", options: ["Stub", "Skeleton", "Transport Layer", "Registry"], answer: 0 },

    { type: "tf", question: "RMI allows objects in different JVMs to communicate as if they were local.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The stub is responsible for server-side method invocation.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "All remote objects must extend java.rmi.server.UnicastRemoteObject.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Marshaling includes both serialization and adding protocol headers.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The Transport Layer is responsible for implementing business logic.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "RMI can only be used for banking applications.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "Serialization converts objects to XML format for transmission.", options: ["True", "False"], answer: 1 },

    // ========================================
    // TUTORIAL 8: RMI Implementation
    // ========================================
    { type: "mcq", question: "Which Java packages are essential for implementing RMI?", options: ["java.net and java.io", "java.rmi, java.rmi.server, and java.rmi.registry", "java.util and java.lang", "java.sql and java.nio"], answer: 1 },
    { type: "mcq", question: "What must a remote interface extend in Java RMI?", options: ["java.io.Serializable", "java.rmi.Remote", "java.lang.Runnable", "java.rmi.server.UnicastRemoteObject"], answer: 1 },
    { type: "mcq", question: "Which class is typically extended by the remote object implementation?", options: ["java.rmi.Naming", "java.rmi.server.UnicastRemoteObject", "java.rmi.RemoteException", "java.rmi.Registry"], answer: 1 },
    { type: "mcq", question: "Which method is used by the server to register a remote object with the RMI registry?", options: ["Naming.lookup()", "Naming.rebind()", "Naming.bind()", "Naming.unbind()"], answer: 1 },
    { type: "mcq", question: "What does the client use to obtain a reference to a remote object?", options: ["Naming.rebind()", "Naming.lookup()", "Naming.register()", "Naming.connect()"], answer: 1 },
    { type: "mcq", question: "What is the role of the RMI registry?", options: ["To compile remote objects", "To act as a naming service for remote objects", "To handle network security", "To serialize method parameters"], answer: 1 },
    { type: "mcq", question: "What is the default port used by the RMI Registry?", options: ["8080", "3306", "1099", "21"], answer: 2 },
    { type: "mcq", question: "Why do remote methods throw RemoteException?", options: ["To improve performance", "To handle network-related failures", "To create threads", "To serialize objects"], answer: 1 },

    { type: "tf", question: "A remote interface must extend java.rmi.Remote.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The client uses the rebind() method to look up a remote object.", options: ["True", "False"], answer: 1 },
    { type: "tf", question: "The lookup() method returns a reference of type Remote.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "The client and server must reference a remote object using the same URL.", options: ["True", "False"], answer: 0 },
    { type: "tf", question: "RMI uses UDP for communication between the client and server.", options: ["True", "False"], answer: 1 },
  ],
};

// ==================== PAGE NAVIGATION ====================
function showPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== DUAA PAGE ====================
function createFloatingHearts() {
  const container = document.getElementById("duaaHearts");
  const hearts = ["💚", "🤲", "🕊️", "✨", "💜", "🌟", "❤️"];
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 8 + "s";
    heart.style.animationDuration = 3 + Math.random() * 3 + "s";
    container.appendChild(heart);
  }
}

function prayAndContinue() {
  let count = localStorage.getItem("duaaCount") || 0;
  count = parseInt(count) + 1;
  localStorage.setItem("duaaCount", count);
  document.getElementById("duaaCounter").textContent = count;
  showToast("جزاك الله خيراً على دعائك 🤲", "success");
  setTimeout(() => showPage("loginPage"), 1500);
}

window.addEventListener("load", () => {
  const count = localStorage.getItem("duaaCount") || 0;
  document.getElementById("duaaCounter").textContent = count;
  createFloatingHearts();
});

// ==================== LOGIN ====================
function handleLogin(e) {
  e.preventDefault();
  const name = document.getElementById("userName").value.trim();
  const id = document.getElementById("userId").value.trim();
  const dept = document.getElementById("userDept").value;
  let valid = true;

  if (!name) { document.getElementById("nameError").style.display = "block"; valid = false; }
  else { document.getElementById("nameError").style.display = "none"; }
  if (!id) { document.getElementById("idError").style.display = "block"; valid = false; }
  else { document.getElementById("idError").style.display = "none"; }
  if (!dept) { document.getElementById("deptError").style.display = "block"; valid = false; }
  else { document.getElementById("deptError").style.display = "none"; }

  if (!valid) return;

  currentUser = { name, id, dept };
  document.getElementById("welcomeName").textContent = name;
  document.getElementById("welcomeId").textContent = id;
  document.getElementById("welcomeDept").textContent = dept.charAt(0).toUpperCase() + dept.slice(1);
  loadSubjects();
  showPage("subjectsPage");
}

// ==================== SUBJECTS ====================
function loadSubjects() {
  const grid = document.getElementById("subjectsGrid");
  grid.innerHTML = "";
  const subjects = subjectsData[currentUser.dept];

  subjects.forEach((sub) => {
    const hasQ = sub.hasQuestions && questionsDB[sub.id];
    const card = document.createElement("div");
    card.className = `subject-card ${hasQ ? "" : "coming-soon"}`;
    if (hasQ) card.onclick = () => startExam(sub.id, sub.name);

    const imgUrl = subjectImages[sub.id] || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop";

    card.innerHTML = `
      ${!hasQ ? '<div class="coming-soon-badge"><div class="coming-soon-text">⏳ Coming Soon<br>انتظر الأسئلة قريباً</div></div>' : ""}
      <div class="subject-img">
        <img src="${imgUrl}" alt="${sub.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop'">
        <div class="subject-img-overlay"></div>
        <div class="subject-img-icon">${sub.icon}</div>
      </div>
      <div class="subject-info">
        <div class="subject-name">${sub.name}</div>
        <div class="subject-meta">
          <span class="subject-questions">${hasQ ? questionsDB[sub.id].length + " Questions" : "No questions yet"}</span>
          <span class="subject-status ${hasQ ? "status-ready" : "status-coming"}">${hasQ ? "✅ Ready" : "⏳ Soon"}</span>
        </div>
        <span class="subject-date">📅 ${sub.date}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ==================== EXAM ====================
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function shuffleMCQOptions(question) {
  const items = question.options.map((opt, index) => ({
    text: opt,
    isCorrect: index === question.answer,
  }));
  shuffleArray(items);
  question.options = items.map((item) => item.text);
  question.answer = items.findIndex((item) => item.isCorrect);
  return question;
}

function startExam(subjectId, subjectName) {
  currentSubject = subjectName;
  currentSubjectId = subjectId;

  // Deep copy + shuffle MCQ options
  currentQuestions = questionsDB[subjectId].map((q) => {
    const copied = { ...q, options: [...q.options] };
    if (copied.type === "mcq") {
      shuffleMCQOptions(copied);
    }
    return copied;
  });

  // Shuffle question order
  shuffleArray(currentQuestions);

  currentQuestionIndex = 0;
  userAnswers = new Array(currentQuestions.length).fill(-1);
  document.getElementById("examSubjectName").textContent = subjectName;
  renderQuestion();
  showPage("examPage");
}

function renderQuestion() {
  const q = currentQuestions[currentQuestionIndex];
  const total = currentQuestions.length;
  const progress = (currentQuestionIndex / total) * 100;

  document.getElementById("examProgressBar").style.width = progress + "%";
  document.getElementById("examProgressText").textContent = `Question ${currentQuestionIndex + 1} of ${total}`;

  const card = document.getElementById("questionCard");
  const letters = ["A", "B", "C", "D"];
  const badgeClass = q.type === "mcq" ? "badge-mcq" : "badge-tf";
  const badgeText = q.type === "mcq" ? "📝 Multiple Choice" : "✅ True / False";

  let optionsHTML = "";
  q.options.forEach((opt, idx) => {
    const selectedClass = userAnswers[currentQuestionIndex] === idx ? "selected" : "";
    const letter = q.type === "mcq" ? letters[idx] : idx === 0 ? "T" : "F";
    optionsHTML += `
      <li class="option-item ${selectedClass}" onclick="selectAnswer(${idx})">
        <span class="option-letter">${letter}</span>
        <span class="option-text">${opt}</span>
      </li>
    `;
  });

  card.innerHTML = `
    <span class="question-type-badge ${badgeClass}">${badgeText}</span>
    <div class="question-number">Question ${currentQuestionIndex + 1} / ${total}</div>
    <div class="question-text">${q.question}</div>
    <ul class="options-list">${optionsHTML}</ul>
  `;

  card.style.animation = "none";
  card.offsetHeight;
  card.style.animation = "slideIn 0.5s ease";

  document.getElementById("prevBtn").disabled = currentQuestionIndex === 0;
  document.getElementById("finishBtn").style.display = currentQuestionIndex === total - 1 ? "flex" : "none";
}

function selectAnswer(idx) {
  userAnswers[currentQuestionIndex] = idx;
  document.querySelectorAll(".option-item").forEach((item) => item.classList.remove("selected"));
  document.querySelectorAll(".option-item")[idx].classList.add("selected");

  if (currentQuestionIndex < currentQuestions.length - 1) {
    setTimeout(() => {
      currentQuestionIndex++;
      renderQuestion();
    }, 400);
  } else {
    const fb = document.getElementById("finishBtn");
    fb.style.display = "flex";
    fb.style.animation = "pulse 1s infinite";
  }
}

function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
}

function goBackToSubjects() {
  if (confirm("Are you sure? Your progress will be lost.")) showPage("subjectsPage");
}

function finishExam() {
  const unanswered = userAnswers.filter((a) => a === -1).length;
  if (unanswered > 0) {
    if (!confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) return;
  }
  calculateResult();
}

// ==================== RESULTS ====================
function calculateResult() {
  let correct = 0, wrong = 0, unanswered = 0;
  const reviewQuestions = [];

  currentQuestions.forEach((q, idx) => {
    const ua = userAnswers[idx];
    if (ua === -1) {
      unanswered++;
      reviewQuestions.push({
        index: idx,
        question: q.question,
        userAnswerText: "⏭️ Unanswered",
        correctAnswerText: q.options[q.answer],
        type: q.type,
        status: "skipped",
      });
    } else if (ua === q.answer) {
      correct++;
    } else {
      wrong++;
      reviewQuestions.push({
        index: idx,
        question: q.question,
        userAnswerText: q.options[ua],
        correctAnswerText: q.options[q.answer],
        type: q.type,
        status: "wrong",
      });
    }
  });

  const total = currentQuestions.length;
  const percentage = Math.round((correct / total) * 100);
  let grade, gradeClass, emoji, message;

  if (percentage >= 85) {
    grade = "Excellent! 🌟"; gradeClass = "grade-excellent"; emoji = "🏆";
    message = "ما شاء الله عليك! أداء ممتاز جداً 🌟 إنت فخر لاهلك، كمّل على كده وربنا يوفقك دايماً يا هندسة! 💪✨";
  } else if (percentage >= 75) {
    grade = "Very Good! 👏"; gradeClass = "grade-very-good"; emoji = "🎉";
    message = "برافو عليك! 🎉 أداء جميل جداً، شوية مذاكرة كمان وهتوصل للامتياز إن شاء الله. ربنا يوفقك! 🙌";
  } else if (percentage >= 60) {
    grade = "Good 👍"; gradeClass = "grade-good"; emoji = "😊";
    message = "كويس أوي! 👍 بس تقدر تعمل أحسن من كده بكتير. راجع الي غلطت فيه وحاول تاني. إنت قدها! 💪";
  } else if (percentage >= 50) {
    grade = "Pass ✓"; gradeClass = "grade-pass"; emoji = "😐";
    message = "عدّيت بس محتاج تشد حيلك أكتر 📚 راجع كويس وذاكر تاني. التعب دلوقتي هيفرق معاك بعدين!";
  } else {
    grade = "Try Again 💪"; gradeClass = "grade-fail"; emoji = "😢";
    message = "متقلقش! كلنا بنتعلم من أخطائنا 🔥 راجع المادة كويس وحاول تاني. إنت أقوى من كده وأنا واثق فيك!";
  }

  // Build review HTML
  let reviewHTML = "";
  if (reviewQuestions.length === 0) {
    reviewHTML = `<div class="review-empty">🎉 ما شاء الله! كل الإجابات صحيحة! 👍</div>`;
  } else {
    reviewHTML = `<div class="review-list">`;
    reviewQuestions.forEach((rq) => {
      const statusIcon = rq.status === "wrong" ? "❌" : "⏭️";
      const statusClass = rq.status === "wrong" ? "review-wrong" : "review-skipped";
      reviewHTML += `
        <div class="review-item ${statusClass}">
          <div class="review-qnum">${statusIcon} Question ${rq.index + 1}</div>
          <div class="review-question">${rq.question}</div>
          <div class="review-answers">
            <div class="review-your"><strong>Your answer:</strong> <span class="your-answer">${rq.userAnswerText}</span></div>
            <div class="review-correct"><strong>Correct answer:</strong> <span class="correct-answer">${rq.correctAnswerText}</span></div>
          </div>
        </div>
      `;
    });
    reviewHTML += `</div>`;
  }

  document.getElementById("resultCard").innerHTML = `
    <div class="result-emoji">${emoji}</div>
    <div class="result-grade ${gradeClass}">${grade}</div>
    <div class="result-score">${percentage}%<span> / 100%</span></div>
    <div class="result-details">
      <div class="detail-item">
        <div class="detail-label">✅ Correct</div>
        <div class="detail-value" style="color: var(--success)">${correct}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">❌ Wrong</div>
        <div class="detail-value" style="color: var(--danger)">${wrong}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">⏭️ Skipped</div>
        <div class="detail-value" style="color: #E67E22">${unanswered}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">📊 Total</div>
        <div class="detail-value">${total}</div>
      </div>
    </div>
    <div class="result-user-info">
      <div class="info-row"><span class="info-label">👤 Name</span><span class="info-value">${currentUser.name}</span></div>
      <div class="info-row"><span class="info-label">🔢 Student ID</span><span class="info-value">${currentUser.id}</span></div>
      <div class="info-row"><span class="info-label">🎓 Department</span><span class="info-value">${currentUser.dept.charAt(0).toUpperCase() + currentUser.dept.slice(1)}</span></div>
      <div class="info-row"><span class="info-label">📚 Subject</span><span class="info-value">${currentSubject}</span></div>
    </div>
    <div class="result-message">${message}</div>
    <div class="result-actions">
      <button class="result-btn result-btn-primary" onclick="retryExam()">🔄 Try Again</button>
      <button class="result-btn result-btn-secondary" onclick="showPage('subjectsPage')">📚 Other Subjects</button>
      <button class="result-btn result-btn-tertiary" id="reviewToggleBtn" onclick="toggleReview()">🔎 Review Answers (${reviewQuestions.length})</button>
    </div>
    <div id="resultReviewContainer" class="result-review" style="display:none; margin-top:16px;">
      ${reviewHTML}
    </div>
  `;
  showPage("resultPage");
  if (percentage >= 85) {
    launchBalloons();
    launchConfetti();
  }
}

function toggleReview() {
  const c = document.getElementById("resultReviewContainer");
  const btn = document.getElementById("reviewToggleBtn");
  if (!c || !btn) return;
  if (c.style.display === "none") {
    c.style.display = "block";
    btn.textContent = "❌ Hide Review";
    setTimeout(() => c.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  } else {
    c.style.display = "none";
    const count = document.querySelectorAll(".review-item").length;
    btn.textContent = `🔎 Review Answers (${count})`;
  }
}

function retryExam() {
  startExam(currentSubjectId, currentSubject);
}

// ==================== CELEBRATIONS ====================
function launchBalloons() {
  const container = document.getElementById("balloonsContainer");
  container.innerHTML = "";
  const colors = ["#FF6B6B", "#6C63FF", "#00C9A7", "#FFD93D", "#FF8A5C", "#A855F7", "#EC4899", "#4facfe", "#43e97b", "#f093fb"];
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const b = document.createElement("div");
      b.className = "balloon";
      b.style.left = Math.random() * 100 + "%";
      b.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      b.style.setProperty("--drift", Math.random() * 200 - 100 + "px");
      b.style.setProperty("--rotate", Math.random() * 360 + "deg");
      b.style.animationDuration = 3 + Math.random() * 3 + "s";
      b.style.width = 40 + Math.random() * 25 + "px";
      b.style.height = 50 + Math.random() * 30 + "px";
      container.appendChild(b);
      setTimeout(() => b.remove(), 7000);
    }, i * 150);
  }
}

function launchConfetti() {
  const colors = ["#FF6B6B", "#6C63FF", "#00C9A7", "#FFD93D", "#FF8A5C", "#A855F7", "#EC4899", "#4facfe"];
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "%";
      c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      c.style.setProperty("--drift", Math.random() * 200 - 100 + "px");
      c.style.width = 5 + Math.random() * 10 + "px";
      c.style.height = 5 + Math.random() * 10 + "px";
      c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      c.style.animationDuration = 2 + Math.random() * 2 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }, i * 50);
  }
}

// ==================== UTILITIES ====================
function showToast(msg, type) {
  const t = document.createElement("div");
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function logout() {
  currentUser = {};
  document.getElementById("userName").value = "";
  document.getElementById("userId").value = "";
  document.getElementById("userDept").value = "";
  showPage("loginPage");
}