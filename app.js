// Question Data
const allQuestions = [
  // Week 0
  { q: "What is ethical hacking?", options: ["Unauthorized intrusion into a system or a network, and commit malicious activities such as privacy invasion, data theft, etc.", "Systematically attempt to penetrate/intrude into a computer system/network on behalf of its owner and find out threats and vulnerabilities."], correct: 1, type: "MCQ" },
  { q: "Which of the following application(s) is/are used to secure personal laptop/desktop?", options: ["Antivirus", "Virus", "Malware", "Firewall"], correct: [0, 3], type: "MSQ" },
  { q: "What does LAN stand for?", options: ["Long Area Network", "Large Area Network", "Local Area Network", "Light Area Network"], correct: 2, type: "MCQ" },
  { q: "Which device is used to connect two different networks?", options: ["Switch", "Router", "Hub", "Repeater"], correct: 1, type: "MCQ" },
  { q: "Which protocol is used to send emails?", options: ["FTP", "SMTP", "HTTP", "SNMP"], correct: 1, type: "MCQ" },
  { q: "Which of the following Linux commands can be used to view network configuration?", options: ["ipconfig", "ifconfig", "ls", "cd", "None of these"], correct: 1, type: "MCQ" },
  { q: "How many layers are there in the OSI model?", options: ["5", "6", "7", "8"], correct: 2, type: "MCQ" },
  { q: "Which of the following is/are transport layer protocol(s)?", options: ["UDP", "TCP", "IP", "Ethernet"], correct: [0, 1], type: "MSQ" },
  { q: "Which layer of the OSI model is responsible for reliable data transmission?", options: ["Data-Link", "Network", "Transport", "Application"], correct: 2, type: "MCQ" },
  { q: "Which port number is normally used by HTTP?", options: ["80", "20", "21", "110"], correct: 0, type: "MCQ" },
  
  // Week 1
  { q: "What is the main objective of ethical hacking?", options: ["Deletes files from a system", "Inserts malwares in a system", "Legally Identify system vulnerabilities", "Steal sensitive information"], correct: 2, type: "MCQ" },
  { q: "Which of the following are types of penetration testing methodologies?", options: ["White Box", "Black Box", "Red Box", "Trojan Horse"], correct: [0, 1], type: "MSQ" },
  { q: "Which of the following switching techniques is more efficient for bursty data traffic?", options: ["Circuit Switching", "Message Switching", "Packet Switching", "None of these"], correct: 2, type: "MCQ" },
  { q: "Which protocol in TCP/IP is connectionless and does not provide reliability?", options: ["TCP", "UDP", "FTP", "TELNET"], correct: 1, type: "MCQ" },
  { q: "Which IP header field prevents infinite looping of packets?", options: ["Header Checksum", "Time to Live", "Fragment offset", "HLEN"], correct: 1, type: "MCQ" },
  { q: "What are the responsibilities of the IP layer?", options: ["Framing", "Route packets", "Provide reliable transmission", "None of these"], correct: 1, type: "MCQ" },
  { q: "Which of the following is/are not a valid field of IP header?", options: ["TTL", "Port Number", "Protocols", "MAC address"], correct: [1, 3], type: "MSQ" },
  { q: "Which of the following statements is/are true about datagram packet switching?", options: ["Requires prior route establishment", "Faster for fewer packet", "Uses dynamic routing", "All packets follow the same path"], correct: [1, 2], type: "MSQ" },
  
  // Week 2
  { q: "Why do we need fragmentation?", options: ["To increase transmission speed", "Due to varying MTU across networks", "To improve encryption", "To compress packet"], correct: 1, type: "MCQ" },
  { q: "IP fragmentation is typically done by:", options: ["Source Host", "Destination Host", "Intermediate Routers", "Hubs"], correct: 2, type: "MCQ" },
  { q: "For reassembling the fragmented packets at the final destination, which of the following header field(s) is(are) used?", options: ["Fragment offset", "Flags", "Port number", "Checksum", "Identification"], correct: [0, 1, 4], type: "MSQ" },
  { q: "Which address classes do the IP addresses 128.0.1.3 and 193.11.23.10 belong to?", options: ["Class A and Class B", "Class B and Class C", "Class C and Class D", "Class A and Class C"], correct: 1, type: "MCQ" },
  { q: "Which IP addresses are reserved for private use?", options: ["10.x.x.x", "172.32.x.x", "192.168.x.x", "128.x.x.x"], correct: [0, 2], type: "MSQ" },
  { q: "What does a TCP segment with SYN =1 and ACK = 0 indicate?", options: ["Connection termination", "Connection reset", "Keep-alive signal", "Initial connection request", "Connection acknowledgement"], correct: 3, type: "MCQ" },
  { q: "What is the size of UDP header?", options: ["16 bits", "16 bytes", "8 bits", "8 bytes"], correct: 3, type: "MCQ" },
  
  // Week 3
  { q: "Which of the following statement(s) is/are false?", options: ["IP protocol uses connection-oriented routing", "IP protocol uses connection-less routing", "In connection-less routing, each packet is treated as an independent packet", "None of these"], correct: [0], type: "MSQ" },
  { q: "Which of the following routing protocols suffers from the count-to-infinity problem?", options: ["OSFP", "BGP", "RIP", "None of these"], correct: 2, type: "MCQ" },
  { q: "Which of the following routing protocols is used for routing between different autonomous systems?", options: ["RIP", "OSFP", "BGP", "ICMP"], correct: 2, type: "MCQ" },
  { q: "In Open Shortest Path First (OSPF) routing protocol, which of the following packets is used to check if the neighbor router is up(active)?", options: ["Link State Request", "Hello Packet", "Link State Acknowledgement", "TCP 3-way handshake", "None of these"], correct: 1, type: "MCQ" },
  
  // Week 4
  { q: "Which of the following statement(s) is/are true?", options: ["A hypervisor allows one host to run multiple virtual machines by sharing resources", "A hypervisor requires one physical machine per virtual machine", "A hypervisor can only run one virtual machine at a time", "Kali-linux is hack proof hypervisor", "None of these"], correct: 0, type: "MCQ" },
  { q: "Which of the following statement(s) is/are true about 'Passive Reconnaissance'?", options: ["Information about the target is collected indirectly", "Information about the target is collected directly", "There is a chance of detection", "There is no chance of detection"], correct: [0, 3], type: "MSQ" },
  { q: "Which operator is used in Google to search for an exact phrase?", options: ["AND", "\" \" (double quotes)", "+", "()"], correct: 1, type: "MCQ" },
  { q: "What does a WHOIS lookup provides?", options: ["Website loading speed", "Source code of webpage", "Historical screenshot of website", "Ownership and registration details of a domain"], correct: 3, type: "MCQ" },
  { q: "An ICMP sweep scan is used to:", options: ["Block TCP connection", "Scan for DNS servers", "Detect live hosts", "Detect phishing emails"], correct: 2, type: "MCQ" },
  { q: "Which of the following option tells NMAP to skip port scanning and perform only host discovery?", options: ["-sS", "-O", "-sn", "-p"], correct: 2, type: "MCQ" },
  
  // Week 5
  { q: "Where are the default NMAP scripts stored in a typical Linux system?", options: ["/usr/bin/nmap/scripts", "/usr/share/nmap/scripts", "/opt/nmap/scripts", "/etc/nmap/scripts"], correct: 1, type: "MCQ" },
  { q: "Which of the following NMAP options runs the default set of NSE scripts?", options: ["--nse", "--script=all", "--script=default", "--run-default"], correct: 2, type: "MCQ" },
  { q: "Which of the following best describes the function of the crunch tool in hacking?", options: ["It scans open ports and running services on a target system", "It generates custom wordlist for password attacks", "It hashes passwords using various algorithms", "It decrypts SSL/TLS encrypted traffic", "None of these"], correct: 1, type: "MCQ" },
  { q: "What is the primary function of the hydra tool in penetration testing?", options: ["Generating custom wordlist for password attacks", "Performing OS fingerprinting", "Performs ARP spoofing attacks", "Brute-force login attempts on network services"], correct: 3, type: "MCQ" },
  { q: "Which malware records the keystrokes that are typed on the keyboard?", options: ["Keylogger", "Virus", "Adware", "None of these"], correct: 0, type: "MCQ" },
  
  // Week 6
  { q: "Which of the following types of attack can the DoS attack be categorized into?", options: ["Interruption", "Interception", "Modification", "Fabrication"], correct: 0, type: "MCQ" },
  { q: "Which of the following statement(s) is/are false?", options: ["In symmetric key cryptography, separate keys are used by sender and receiver", "In symmetric key cryptography, a single key is used by sender and receiver", "In asymmetric key cryptography, separate keys are used by sender and receiver", "In asymmetric key cryptography, a single key is used by sender and receiver"], correct: [0, 3], type: "MSQ" },
  { q: "On which difficult mathematical problem does the security of RSA algorithm depend on?", options: ["Discrete logarithm problem", "Testing whether a given number if prime or not", "Prime factorization problem", "The RSA threshold detection"], correct: 2, type: "MCQ" },
  { q: "If a receiver A wants to carry out decryption on a message received from B using public-key cryptography, which of the following key will be used for decryption by A?", options: ["A's public key", "A's private key", "B's public key", "B's private key"], correct: 1, type: "MCQ" },
  { q: "Which cryptographic algorithms uses the same key for encryption and decryption?", options: ["RSA", "Diffie-Hellman", "DES", "AES"], correct: [2, 3], type: "MSQ" },
  
  // Week 7
  { q: "Which type of mapping is implemented by cryptographic hash function?", options: ["One-to-One", "Many-to-One", "One-to-Many", "Many-to-Many"], correct: 1, type: "MCQ" },
  { q: "Which of the following is provided by Unkeyed hash function (Modification Detection Code)?", options: ["Integrity", "Authenticity", "Confidentiality", "Availability"], correct: 0, type: "MCQ" },
  { q: "Which of the following are UNKEYED hash functions?", options: ["MD5", "HMAC", "SHA-256", "CMAC"], correct: [0, 2], type: "MSQ" },
  { q: "Which property of digital signature ensures that a signer cannot deny a valid signature created by them?", options: ["Confidentiality", "Integrity", "Non-repudiation", "Availability"], correct: 2, type: "MCQ" },
  { q: "In IPSec, which mode encapsulates only the transport layer information with protection?", options: ["Tunnel Mode", "Transport Mode", "Replay Mode", "Confidential Mode"], correct: 1, type: "MCQ" },
  
  // Week 8
  { q: "Which one of the following best describes steganography?", options: ["Use encrypting/decryption technique so that data can be read only by intended recipient", "Hiding the existence of a message by embedding it inside another medium (audio/video/image)", "Digitally sign a message to provide authenticity", "Compress data to reduce transmission size"], correct: 1, type: "MCQ" },
  { q: "Which of the following does not correspond to physiological biometrics?", options: ["Fingerprint", "Iris", "Retina", "Signature"], correct: 3, type: "MCQ" },
  { q: "What is denial-of-service attack?", options: ["An attack on a system whereby stored files get modified or deleted", "An attack that prevents legitimate users from accessing some service", "An attack that modifies the stored password information in a system", "None of these"], correct: 1, type: "MCQ" },
  { q: "Which of the following is an example of denial-of-service attack?", options: ["Ping-of-death", "SQL injection", "Phishing", "Smurf attack"], correct: [0, 3], type: "MSQ" },
  
  // Week 9
  { q: "Which mode allows a network interface card (NIC) to capture all traffic on the network segment regardless of the destination?", options: ["Monitor mode", "Transparent mode", "Promiscuous mode", "Hypervisor mode"], correct: 2, type: "MCQ" },
  { q: "Which of the following protocols are vulnerable to sniffing attack?", options: ["HTTP", "FTP", "HTTPS", "SSL"], correct: [0, 1], type: "MSQ" },
  { q: "Which of the following is NOT a human-based social engineering attack?", options: ["Impersonation", "Shoulder surfing", "Piggybacking", "Phishing"], correct: 3, type: "MCQ" },
  { q: "A DoS attack that exploits the TCP three-way handshake is called:", options: ["SYN Flooding", "ICMP Flood", "Ping of Death", "UDP Flood"], correct: 0, type: "MCQ" },
  { q: "Which tool performs a DoS attack by sending partial HTTP requests and never completing them?", options: ["Hydra", "Wireshark", "Slowloris", "Crunch"], correct: 2, type: "MCQ" },
  
  // Week 10
  { q: "Which of the following is/are not an example of hardware-based attack?", options: ["Side-channel attack", "Physical probing", "Denial of service", "SQL injection"], correct: [2, 3], type: "MSQ" },
  { q: "What is hardware Trojan?", options: ["A virus that infects software", "A malicious change inside a chip", "A tool used for testing hardware", "A feature to make hardware faster"], correct: 1, type: "MCQ" },
  
  // Week 11
  { q: "Which of the following Metasploit modules is used to take advantage of a vulnerability on some target system?", options: ["Exploit", "Payload", "Auxiliary", "Encoder", "None of these"], correct: 0, type: "MCQ" },
  { q: "Which SQLMAP option lists all database names on the target?", options: ["--dbs", "--tables", "--databases", "--dump", "--current-db"], correct: 0, type: "MCQ" },
  { q: "Which of the following is not a type of SQL injection technique?", options: ["Error-based", "Union query-based", "Opcode injection", "Boolean-based blind"], correct: 2, type: "MCQ" },
  { q: "Which of the following are recognized types of XSS attacks?", options: ["Stored (persistent) XSS", "Reflected (non-persistent) XSS", "DOM-based XSS", "SQL-based XSS", "Cookie Injection XSS"], correct: [0, 1, 2], type: "MSQ" },
  
  // Week 12
  { q: "Which option is used for ICMP echo sweep in NMAP?", options: ["-PE", "-PS", "-PP", "-PM"], correct: 0, type: "MCQ" },
  { q: "By default NMAP scans how many ports?", options: ["10", "100", "1000", "65536"], correct: 2, type: "MCQ" },
  { q: "Which scanning technique uses full 3-way handshake?", options: ["TCP SYN scan", "TCP Connect scan", "ICMP Sweep scan", "FIN scan"], correct: 1, type: "MCQ" },
  { q: "Which of the following NMAP option is used for OS discovery?", options: ["-O", "-TO", "-SO", "None of these"], correct: 0, type: "MCQ" }
];

// Application State
let currentScreen = 'home';
let currentQuestionIndex = 0;
let userAnswers = [];
let testStartTime = null;
let timerInterval = null;
let attemptHistory = [];
let currentAttemptData = null;
let viewingAttemptId = null;

// Initialize Application
function init() {
  updateHomeStats();
  showScreen('homeScreen');
}

// Screen Management
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');
  window.scrollTo(0, 0);
}

// Home Screen Functions
function updateHomeStats() {
  document.getElementById('totalQuestions').textContent = allQuestions.length;
  document.getElementById('totalAttempts').textContent = attemptHistory.length;
  
  if (attemptHistory.length > 0) {
    const scores = attemptHistory.map(a => a.score);
    const bestScore = Math.max(...scores);
    const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    
    document.getElementById('bestScore').textContent = `${bestScore}/${allQuestions.length}`;
    document.getElementById('avgScore').textContent = `${avgScore}/${allQuestions.length}`;
  } else {
    document.getElementById('bestScore').textContent = '-';
    document.getElementById('avgScore').textContent = '-';
  }
}

function goToHome() {
  updateHomeStats();
  showScreen('homeScreen');
}

// Test Functions
function startNewTest() {
  currentQuestionIndex = 0;
  userAnswers = new Array(allQuestions.length).fill(null);
  testStartTime = Date.now();
  
  showScreen('testScreen');
  startTimer();
  renderQuestionIndicators();
  displayQuestion();
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  
  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - testStartTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    document.getElementById('timer').textContent = 
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function renderQuestionIndicators() {
  const container = document.getElementById('questionIndicators');
  container.innerHTML = '';
  
  allQuestions.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.className = 'question-indicator';
    indicator.textContent = index + 1;
    
    if (userAnswers[index] !== null) {
      indicator.classList.add('answered');
    }
    if (index === currentQuestionIndex) {
      indicator.classList.add('current');
    }
    
    indicator.onclick = () => jumpToQuestion(index);
    container.appendChild(indicator);
  });
}

function jumpToQuestion(index) {
  currentQuestionIndex = index;
  displayQuestion();
}

function displayQuestion() {
  const question = allQuestions[currentQuestionIndex];
  
  document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
  document.getElementById('totalQuestionsTest').textContent = allQuestions.length;
  document.getElementById('questionType').textContent = question.type === 'MCQ' ? 'Single Choice' : 'Multiple Choice - Select all that apply';
  document.getElementById('questionText').textContent = question.q;
  
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = '';
  
  question.options.forEach((option, index) => {
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option';
    
    const inputType = question.type === 'MCQ' ? 'radio' : 'checkbox';
    const input = document.createElement('input');
    input.type = inputType;
    input.name = 'option';
    input.value = index;
    input.id = `option${index}`;
    
    // Check if this option is selected
    if (question.type === 'MCQ') {
      input.checked = userAnswers[currentQuestionIndex] === index;
    } else {
      input.checked = userAnswers[currentQuestionIndex] && userAnswers[currentQuestionIndex].includes(index);
    }
    
    input.onchange = () => handleOptionChange(index);
    
    const label = document.createElement('label');
    label.className = 'option-text';
    label.htmlFor = `option${index}`;
    label.textContent = option;
    
    if (input.checked) {
      optionDiv.classList.add('selected');
    }
    
    optionDiv.appendChild(input);
    optionDiv.appendChild(label);
    optionDiv.onclick = (e) => {
      if (e.target !== input) {
        input.click();
      }
    };
    
    optionsContainer.appendChild(optionDiv);
  });
  
  // Update navigation buttons
  document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
  
  if (currentQuestionIndex === allQuestions.length - 1) {
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('submitBtn').style.display = 'block';
  } else {
    document.getElementById('nextBtn').style.display = 'block';
    document.getElementById('submitBtn').style.display = 'none';
  }
  
  updateProgressBar();
  renderQuestionIndicators();
  window.scrollTo(0, 0);
}

function handleOptionChange(optionIndex) {
  const question = allQuestions[currentQuestionIndex];
  
  if (question.type === 'MCQ') {
    userAnswers[currentQuestionIndex] = optionIndex;
  } else {
    if (!userAnswers[currentQuestionIndex]) {
      userAnswers[currentQuestionIndex] = [];
    }
    
    const answers = userAnswers[currentQuestionIndex];
    const index = answers.indexOf(optionIndex);
    
    if (index > -1) {
      answers.splice(index, 1);
    } else {
      answers.push(optionIndex);
    }
    
    userAnswers[currentQuestionIndex] = answers.length > 0 ? answers : null;
  }
  
  renderQuestionIndicators();
  updateProgressBar();
  
  // Update visual feedback
  document.querySelectorAll('.option').forEach((opt, idx) => {
    const input = opt.querySelector('input');
    if (input.checked) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });
}

function updateProgressBar() {
  const answeredCount = userAnswers.filter(a => a !== null).length;
  const progress = (answeredCount / allQuestions.length) * 100;
  document.getElementById('progressFill').style.width = `${progress}%`;
}

function previousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    displayQuestion();
  }
}

function nextQuestion() {
  if (currentQuestionIndex < allQuestions.length - 1) {
    currentQuestionIndex++;
    displayQuestion();
  }
}

function confirmSubmit() {
  const unansweredCount = userAnswers.filter(a => a === null).length;
  const modal = document.getElementById('confirmModal');
  const message = document.getElementById('confirmMessage');
  
  if (unansweredCount > 0) {
    message.textContent = `You have ${unansweredCount} unanswered question(s). Are you sure you want to submit?`;
  } else {
    message.textContent = 'Are you sure you want to submit the test?';
  }
  
  modal.classList.add('active');
}

function closeConfirmModal() {
  document.getElementById('confirmModal').classList.remove('active');
}

function submitTest() {
  closeConfirmModal();
  stopTimer();
  
  const timeTaken = Math.floor((Date.now() - testStartTime) / 1000);
  
  // Calculate score
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  
  allQuestions.forEach((question, index) => {
    const userAnswer = userAnswers[index];
    
    if (userAnswer === null) {
      unansweredCount++;
    } else if (question.type === 'MCQ') {
      if (userAnswer === question.correct) {
        correctCount++;
      } else {
        wrongCount++;
      }
    } else { // MSQ
      const correctAnswers = question.correct.sort();
      const userAnswersSorted = Array.isArray(userAnswer) ? userAnswer.sort() : [];
      
      if (JSON.stringify(correctAnswers) === JSON.stringify(userAnswersSorted)) {
        correctCount++;
      } else {
        wrongCount++;
      }
    }
  });
  
  // Save attempt
  const attempt = {
    attemptId: Date.now(),
    date: new Date().toLocaleString(),
    score: correctCount,
    totalQuestions: allQuestions.length,
    timeTaken: timeTaken,
    answers: [...userAnswers],
    questions: JSON.parse(JSON.stringify(allQuestions))
  };
  
  attemptHistory.unshift(attempt);
  currentAttemptData = attempt;
  
  // Display results
  displayResults(correctCount, wrongCount, unansweredCount, timeTaken);
}

function displayResults(correctCount, wrongCount, unansweredCount, timeTaken) {
  const totalQuestions = allQuestions.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  
  document.getElementById('scoreMain').textContent = `${correctCount}/${totalQuestions}`;
  document.getElementById('scorePercentage').textContent = `${percentage}%`;
  document.getElementById('correctCount').textContent = correctCount;
  document.getElementById('wrongCount').textContent = wrongCount;
  document.getElementById('unansweredCount').textContent = unansweredCount;
  
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;
  document.getElementById('timeTaken').textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  showScreen('resultsScreen');
}

function backToResults() {
  if (currentAttemptData) {
    const correctCount = currentAttemptData.score;
    const wrongCount = currentAttemptData.answers.filter((ans, idx) => {
      if (ans === null) return false;
      const question = currentAttemptData.questions[idx];
      if (question.type === 'MCQ') {
        return ans !== question.correct;
      } else {
        const correctAnswers = question.correct.sort();
        const userAnswersSorted = Array.isArray(ans) ? ans.sort() : [];
        return JSON.stringify(correctAnswers) !== JSON.stringify(userAnswersSorted);
      }
    }).length;
    const unansweredCount = currentAttemptData.answers.filter(a => a === null).length;
    
    displayResults(correctCount, wrongCount, unansweredCount, currentAttemptData.timeTaken);
  }
}

// Answer Review Functions
function viewAnswers() {
  displayAnswerReview(currentAttemptData);
}

function displayAnswerReview(attemptData) {
  const container = document.getElementById('reviewContainer');
  container.innerHTML = '';
  
  const scoreInfo = `Score: ${attemptData.score}/${attemptData.totalQuestions} (${Math.round((attemptData.score / attemptData.totalQuestions) * 100)}%)`;
  document.getElementById('reviewScore').textContent = scoreInfo;
  
  attemptData.questions.forEach((question, index) => {
    const userAnswer = attemptData.answers[index];
    const reviewDiv = document.createElement('div');
    reviewDiv.className = 'review-question';
    
    // Determine if answer is correct
    let isCorrect = false;
    if (userAnswer === null) {
      isCorrect = false;
    } else if (question.type === 'MCQ') {
      isCorrect = userAnswer === question.correct;
    } else {
      const correctAnswers = question.correct.sort();
      const userAnswersSorted = Array.isArray(userAnswer) ? userAnswer.sort() : [];
      isCorrect = JSON.stringify(correctAnswers) === JSON.stringify(userAnswersSorted);
    }
    
    const status = userAnswer === null ? 'unanswered' : (isCorrect ? 'correct' : 'wrong');
    
    reviewDiv.innerHTML = `
      <div class="review-question-header">
        <div class="review-question-number">Question ${index + 1}</div>
        <div class="review-status ${status}">
          ${status === 'correct' ? '✓ Correct' : (status === 'wrong' ? '✗ Wrong' : 'Not Answered')}
        </div>
      </div>
      <div class="review-question-text">${question.q}</div>
      <div class="review-options" id="reviewOptions${index}"></div>
    `;
    
    container.appendChild(reviewDiv);
    
    const optionsContainer = document.getElementById(`reviewOptions${index}`);
    
    question.options.forEach((option, optIndex) => {
      const optionDiv = document.createElement('div');
      optionDiv.className = 'review-option';
      
      let isUserAnswer = false;
      let isCorrectAnswer = false;
      
      if (question.type === 'MCQ') {
        isUserAnswer = userAnswer === optIndex;
        isCorrectAnswer = question.correct === optIndex;
      } else {
        isUserAnswer = Array.isArray(userAnswer) && userAnswer.includes(optIndex);
        isCorrectAnswer = question.correct.includes(optIndex);
      }
      
      if (isCorrectAnswer) {
        optionDiv.classList.add('correct');
      } else if (isUserAnswer) {
        optionDiv.classList.add('wrong');
      }
      
      let icon = '';
      let label = '';
      
      if (isCorrectAnswer) {
        icon = '✓';
        label = isUserAnswer ? 'Your answer (Correct)' : 'Correct answer';
      } else if (isUserAnswer) {
        icon = '✗';
        label = 'Your answer (Wrong)';
      }
      
      optionDiv.innerHTML = `
        ${icon ? `<span class="review-option-icon">${icon}</span>` : '<span class="review-option-icon"></span>'}
        <div class="review-option-text">
          ${option}
          ${label ? `<span class="review-option-label">${label}</span>` : ''}
        </div>
      `;
      
      optionsContainer.appendChild(optionDiv);
    });
  });
  
  showScreen('reviewScreen');
}

// Attempt History Functions
function showAttemptHistory() {
  const container = document.getElementById('historyContainer');
  
  if (attemptHistory.length === 0) {
    container.innerHTML = '<p class="no-attempts">No attempts yet. Start your first test!</p>';
  } else {
    container.innerHTML = '';
    
    attemptHistory.forEach((attempt, index) => {
      const percentage = Math.round((attempt.score / attempt.totalQuestions) * 100);
      const minutes = Math.floor(attempt.timeTaken / 60);
      const seconds = attempt.timeTaken % 60;
      const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      
      const historyItem = document.createElement('div');
      historyItem.className = 'history-item';
      historyItem.innerHTML = `
        <div class="history-info">
          <div class="history-attempt-number">Attempt #${attemptHistory.length - index}</div>
          <div class="history-date">${attempt.date}</div>
          <div class="history-score">${attempt.score}/${attempt.totalQuestions} (${percentage}%)</div>
          <div class="history-time">Time: ${timeStr}</div>
        </div>
        <button class="btn btn--primary" onclick="viewAttemptDetails(${attempt.attemptId})">View Details</button>
      `;
      
      container.appendChild(historyItem);
    });
  }
  
  showScreen('historyScreen');
}

function viewAttemptDetails(attemptId) {
  const attempt = attemptHistory.find(a => a.attemptId === attemptId);
  if (!attempt) return;
  
  viewingAttemptId = attemptId;
  
  const percentage = Math.round((attempt.score / attempt.totalQuestions) * 100);
  const minutes = Math.floor(attempt.timeTaken / 60);
  const seconds = attempt.timeTaken % 60;
  const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  document.getElementById('attemptInfo').innerHTML = `
    <div class="attempt-info-date">${attempt.date}</div>
    <div class="attempt-info-score">${attempt.score}/${attempt.totalQuestions} (${percentage}%) • Time: ${timeStr}</div>
  `;
  
  displayAttemptAnswerReview(attempt);
}

function displayAttemptAnswerReview(attemptData) {
  const container = document.getElementById('attemptDetailsContainer');
  container.innerHTML = '';
  
  attemptData.questions.forEach((question, index) => {
    const userAnswer = attemptData.answers[index];
    const reviewDiv = document.createElement('div');
    reviewDiv.className = 'review-question';
    
    let isCorrect = false;
    if (userAnswer === null) {
      isCorrect = false;
    } else if (question.type === 'MCQ') {
      isCorrect = userAnswer === question.correct;
    } else {
      const correctAnswers = question.correct.sort();
      const userAnswersSorted = Array.isArray(userAnswer) ? userAnswer.sort() : [];
      isCorrect = JSON.stringify(correctAnswers) === JSON.stringify(userAnswersSorted);
    }
    
    const status = userAnswer === null ? 'unanswered' : (isCorrect ? 'correct' : 'wrong');
    
    reviewDiv.innerHTML = `
      <div class="review-question-header">
        <div class="review-question-number">Question ${index + 1}</div>
        <div class="review-status ${status}">
          ${status === 'correct' ? '✓ Correct' : (status === 'wrong' ? '✗ Wrong' : 'Not Answered')}
        </div>
      </div>
      <div class="review-question-text">${question.q}</div>
      <div class="review-options" id="attemptReviewOptions${index}"></div>
    `;
    
    container.appendChild(reviewDiv);
    
    const optionsContainer = document.getElementById(`attemptReviewOptions${index}`);
    
    question.options.forEach((option, optIndex) => {
      const optionDiv = document.createElement('div');
      optionDiv.className = 'review-option';
      
      let isUserAnswer = false;
      let isCorrectAnswer = false;
      
      if (question.type === 'MCQ') {
        isUserAnswer = userAnswer === optIndex;
        isCorrectAnswer = question.correct === optIndex;
      } else {
        isUserAnswer = Array.isArray(userAnswer) && userAnswer.includes(optIndex);
        isCorrectAnswer = question.correct.includes(optIndex);
      }
      
      if (isCorrectAnswer) {
        optionDiv.classList.add('correct');
      } else if (isUserAnswer) {
        optionDiv.classList.add('wrong');
      }
      
      let icon = '';
      let label = '';
      
      if (isCorrectAnswer) {
        icon = '✓';
        label = isUserAnswer ? 'Your answer (Correct)' : 'Correct answer';
      } else if (isUserAnswer) {
        icon = '✗';
        label = 'Your answer (Wrong)';
      }
      
      optionDiv.innerHTML = `
        ${icon ? `<span class="review-option-icon">${icon}</span>` : '<span class="review-option-icon"></span>'}
        <div class="review-option-text">
          ${option}
          ${label ? `<span class="review-option-label">${label}</span>` : ''}
        </div>
      `;
      
      optionsContainer.appendChild(optionDiv);
    });
  });
  
  showScreen('attemptDetailsScreen');
}

// Initialize app on load
init();