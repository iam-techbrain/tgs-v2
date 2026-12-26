// Script data from the document
        const botScripts = {
            script1: {
                    title: "Admission for KG-I to Grade 3",
                    // initialMessage: "Surely, I will assist you with the admission process. Please provide the following details:",

                    fields: [
                        {
                            label: "Please enter student's name",
                            field: "student_name",
                            required: true,
                            type: "text"
                        },

                        {
                            label: (formData) => 
                            `Age of ${formData.student_name} is`,
                            field: "age",
                            required: true,
                            type: "radio",
                            ui: "card",   // 👈 ADD THIS
                            options: [
                                "3 years",
                                "4 years",
                                "5 years",
                                "6 years",
                                "7 years",
                                "8 years"
                            ]
                        },
                        {
                            // label: "Student is looking for admission in Grade",
                            label: (formData) => 
                                `${formData.student_name} is looking for admission in Grade`,
                            field: "grade",
                            required: true,
                            type: "radio",
                            ui: "card",   // 👈 ADD THIS
                            options: [
                                "KG-I",
                                "KG-II",
                                "Grade 1",
                                "Grade 2",
                                "Grade 3"
                            ]
                        },

                        {
                            label: "You need the school brochure & fee structure via",
                            field: "contact_mode",
                            required: true,
                            type: "radio",
                            ui: "card",
                            options: [
                                "Callback",
                                "Whatsapp"
                            ]
                        },

                        {
                            label: "Please help us with your phone number and we will provide you all the details:",
                            field: "phone",
                            required: true,
                            type: "tel"
                        },

                                   // QUERY TYPE
                        {
                            label: "Do you have any?",
                            field: "query_type",
                            required: true,
                            type: "radio",
                            ui: "card",
                            options: [
                                "Specific Query",
                                "Want General Information"
                            ]
                        },

                        // QUERY INPUT (ONLY IF SPECIFIC)
                        {
                            label: "Please enter your query below",
                            field: "query",
                            required: false,
                            type: "textarea",
                            showIf: {
                                field: "query_type",
                                value: "Specific Query"
                            }
                        }
                    ],
                    finalMessage: "Thank you. We will contact you shortly."
                },
                script2: {
                    title: "Admission for Grade 4 to Grade 8",
                    // initialMessage: "Surely, I will assist you with the admission process. Please provide the following details:",

                    fields: [
                        {
                            label: "Please enter student's name",
                            field: "student_name",
                            required: true,
                            type: "text"
                        },

                        {
                            // label: "Student is looking for admission in Grade",
                            label: (formData) => 
                                `${formData.student_name} is looking for admission in Grade`,
                            field: "grade",
                            required: true,
                            type: "radio",
                            ui: "card",   // 👈 ADD THIS
                            options: [
                                "Grade 4",
                                "Grade 5",
                                "Grade 6",
                                "Grade 7",
                                "Grade 8"
                            ]
                        },

                        {
                            label: "You need the school brochure & fee structure via",
                            field: "contact_mode",
                            required: true,
                            type: "radio",
                            ui: "card",
                            options: [
                                "Callback",
                                "Whatsapp"
                            ]
                        },

                        {
                            label: "Please help us with your phone number and we will provide you all the details",
                            field: "phone",
                            required: true,
                            type: "tel"
                        },

                                   // QUERY TYPE
                        {
                            label: "Do you have any?",
                            field: "query_type",
                            required: true,
                            type: "radio",
                            ui: "card",
                            options: [
                                "Specific Query",
                                "Want General Information"
                            ]
                        },

                        // QUERY INPUT (ONLY IF SPECIFIC)
                        {
                            label: "Please enter your query below",
                            field: "query",
                            required: false,
                            type: "textarea",
                            showIf: {
                                field: "query_type",
                                value: "Specific Query"
                            }
                        }
                    ],
                    finalMessage: "Thank you. We will contact you shortly"
                },
                script3: {
                        title: "Admission for Plus Two",

                        // initialMessage: "Surely, I will assist you with the admission process. Please provide the following details:",

                        fields: [

                            // STUDENT NAME
                            {
                                label: "Please enter student's name",
                                field: "student_name",
                                required: true,
                                type: "text"
                            },

                            // SCHOOL NAME
                            {
                                label: "In which school is the student currently studying?",
                                field: "school_name",
                                required: true,
                                type: "text"
                            },

                            // STREAM DECISION
                            {
                                message: (formData) => 
                                `${formData.student_name}, you are entering an important phase and your decision should be well thought off. Let me assist as much as I can.`,
                                label: "Have you decided the stream / subject you will be taking in plus two?",
                                field: "stream_decided",
                                required: true,
                                type: "radio",
                                ui: "card",
                                options: ["Yes", "No"]
                            },

                            // YES CONDITION - STREAM SELECTION
                            {
                                label: "Which one will you be going for?",
                                field: "stream",
                                required: true,
                                type: "radio",
                                ui: "card",
                                options: [
                                    "PCM",
                                    "PCB",
                                    "Commerce",
                                    "Humanities"
                                ],
                                showIf: {
                                    field: "stream_decided",
                                    value: "Yes"
                                }
                            },

                            // CONTACT MODE
                            {
                                message: "Our career counselor will help you make the right choice.",
                                label: "How do you like to be contacted? We will share the necessary details (brochure / fee structure, etc)",
                                field: "contact_mode",
                                required: true,
                                type: "radio",
                                ui: "card",
                                options: [
                                    "Callback",
                                    "Whatsapp"
                                ]
                            },

                            // PHONE
                            {
                                label: "Please help us with your phone number and we will provide you all the details.",
                                field: "phone",
                                required: true,
                                type: "tel"
                            },

                            // QUERY TYPE
                            {
                                label: "Do you have any?",
                                field: "query_type",
                                required: true,
                                type: "radio",
                                ui: "card",
                                options: [
                                    "Specific Query",
                                    "Want General Information"
                                ]
                            },

                            // QUERY INPUT (ONLY IF SPECIFIC)
                            {
                                label: "Please enter your query below",
                                field: "query",
                                required: false,
                                type: "textarea",
                                showIf: {
                                    field: "query_type",
                                    value: "Specific Query"
                                }
                            }
                        ],

                        finalMessage: "Thank you. We will contact you shortly."
                    }
            };

        // Chat state variables
        let currentScript = null;
        let currentQuestion = 0;
        let formData = {};
        let awaitingResponse = false;

        // Initialize the chat when the page loads
        // window.onload = function () {
        //     showWelcomeMessage();
        // };
        
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", showWelcomeMessage);
        } else {
            showWelcomeMessage();
        }

        function showWelcomeMessage() {
            let chatBox = document.getElementById("chatBox");
            chatBox.innerHTML = '';

            addBotMessage('Welcome to TGS. I’m your Admission Assistant “T-Assist”.', 0);
            addBotMessage("Admission of your child is an important decision and proper information helps you take the right decision:",0);
            addBotMessage("Let me assist you in the best possible manner. Select the below option:",0);

            // Show script options as buttons after a delay
            setTimeout(() => {
                let optionsDiv = document.createElement('div');
                optionsDiv.className = 'message bot-message';
                optionsDiv.innerHTML = `
                    <div class="script-options">
                        <button class="script-option" onclick="selectScript('script1')">Admission for KG-I to Grade 3</button>
                        <button class="script-option" onclick="selectScript('script2')">Admission for Grade 4 to Grade 8</button>
                        <button class="script-option" onclick="selectScript('script3')">Admission for Plus Two</button>
                    </div>
                `;
                chatBox.appendChild(optionsDiv);
                chatBox.scrollTop = chatBox.scrollHeight;
            },0);
        }

        function selectScript(scriptId) {
            currentScript = scriptId;
            formData = {};
            currentQuestion = 0;

            // Add user's selection as a message
            let chatBox = document.getElementById("chatBox");
            let userMessage = document.createElement('div');
            userMessage.className = 'message user-message';
            userMessage.textContent = botScripts[scriptId].title;
            chatBox.appendChild(userMessage);
            chatBox.scrollTop = chatBox.scrollHeight;

            // Start the script process
            setTimeout(() => {
                startScriptProcess();
            },0);
        }

        function startScriptProcess() {
            const script = botScripts[currentScript];

            // Show initial message
            // addBotMessage(script.initialMessage, 0);

            // Start collecting information
            setTimeout(() => {
                askNextQuestion();
            }, 0);
        }

        function askNextQuestion() {
            const script = botScripts[currentScript];

            if (currentQuestion < script.fields.length) {
                const field = script.fields[currentQuestion];

                // 🔥 CARD UI
                if (field.type === "radio" && field.ui === "card") {

                    awaitingResponse = false;

                    // ✅ STEP 1: message show karo (agar hai)
                    if (field.message) {
                        const msg = typeof field.message === "function"
                            ? field.message(formData)
                            : field.message;

                        addBotMessage(msg, 0);
                    }

                    // ✅ STEP 2: label (question) show karo + options
                    addBotMessage(
                        typeof field.label === "function"
                            ? field.label(formData)
                            : field.label,
                        0,
                        () => {

                            let optionsHtml = `<div class="option-group">`;

                            field.options.forEach(opt => {
                                optionsHtml += `
                                    <div class="option" onclick="selectOption(this, '${field.field}', '${opt}')">
                                        ${opt}
                                    </div>
                                `;
                            });

                            optionsHtml += `</div>`;

                            let chatBox = document.getElementById("chatBox");

                            let optionDiv = document.createElement('div');
                            optionDiv.className = 'message bot-message';
                            optionDiv.innerHTML = optionsHtml;

                            chatBox.appendChild(optionDiv);
                            chatBox.scrollTop = chatBox.scrollHeight;
                        }
                    );

                    return;
                }

                // 🔥 NORMAL INPUT (TEXT / TEL / TEXTAREA)
                if (field.message) {
                    const msg = typeof field.message === "function"
                        ? field.message(formData)
                        : field.message;

                    addBotMessage(msg, 0);
                }

                addBotMessage(
                    typeof field.label === "function"
                        ? field.label(formData)
                        : field.label,
                    0
                );

                awaitingResponse = true;

            } else {
                if (!formData.submitted) {
                    formData.submitted = true;
                    submitFormData();
                    showScriptContent();
                }
            }
        }
        
                

        function showScriptContent() {
            const script = botScripts[currentScript];

            // Show FAQs if available
            if (script.faqs) {
                script.faqs.forEach((faq, index) => {
                    setTimeout(() => {
                        let faqDiv = document.createElement('div');
                        faqDiv.className = 'message bot-message';
                        faqDiv.innerHTML = `
                            <strong>${faq.question}</strong>
                            <div class="faq-answer">${faq.answer}</div>
                            ${faq.additionalInfo ? `<div class="faq-answer">${faq.additionalInfo}</div>` : ''}
                            ${faq.action ? `<div>${faq.action}</div>` : ''}
                        `;
                        document.getElementById("chatBox").appendChild(faqDiv);
                        document.getElementById("chatBox").scrollTop = document.getElementById("chatBox").scrollHeight;
                    }, index * 1500);
                });
            }

            // Show responses if available
            if (script.responses) {
                setTimeout(() => {
                    script.responses.forEach((response, index) => {
                        setTimeout(() => {
                            addBotMessage(response, 0);
                        }, index * 1500);
                    });
                }, script.faqs ? script.faqs.length * 1500 : 0);
            }

            // Show final message
            setTimeout(() => {
                addBotMessage(script.finalMessage, 0);

                // Show option to start over
                setTimeout(() => {
                    let restartDiv = document.createElement('div');
                    restartDiv.className = 'message bot-message';
                    restartDiv.innerHTML = `
                        Would you like to explore another admission query?
                        <div class="yes-no-buttons">
                            <button class="yes-button" onclick="showWelcomeMessage()">Yes, Start Over</button>
                             <button class="no-button" onclick="addBotMessage('Thank you for using TBot.', 0)">No, Thanks</button>
                        </div>
                    `;
                    document.getElementById("chatBox").appendChild(restartDiv);
                    document.getElementById("chatBox").scrollTop = document.getElementById("chatBox").scrollHeight;
                }, 2000);
            }, (script.faqs ? script.faqs.length * 1500 : 0) + (script.responses ? script.responses.length * 1500 : 0));
        }

       
      function addBotMessage(message, delay = 0, callback = null) {

            let chatBox = document.getElementById("chatBox");

            let messageDiv = document.createElement('div');
            messageDiv.className = 'message bot-message';
            messageDiv.innerHTML = message;

            chatBox.appendChild(messageDiv);
            chatBox.scrollTop = chatBox.scrollHeight;

            if (callback) callback();
        }

        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }

        function sendMessage() {
            let input = document.getElementById("userInput").value.trim();
            if (input === "") return;

            let chatBox = document.getElementById("chatBox");
            let userMessage = document.createElement('div');
            userMessage.className = 'message user-message';
            userMessage.textContent = input;
            chatBox.appendChild(userMessage);
            chatBox.scrollTop = chatBox.scrollHeight;

            document.getElementById("userInput").value = "";

            setTimeout(() => {
                processUserInput(input);
            }, 0);
        }

        function processUserInput(input) {
            if (currentScript && awaitingResponse) {
                // Process form field response
                processFormAnswer(input);
            } else if (input.toLowerCase().includes("thank") || input.toLowerCase().includes("thanks")) {
                addBotMessage("You're welcome! 😊 Let me know if you have any other questions.", 0);
            } else if (input.toLowerCase().includes("hi") || input.toLowerCase().includes("hello") || input.toLowerCase().includes("hey")) {
                addBotMessage("Hello there! 👋 How can I assist you today?", 0);
            } else {
                addBotMessage("Please wait....", 0);
            }
        }

        function processFormAnswer(answer) {
            const script = botScripts[currentScript];
            const currentField = script.fields[currentQuestion];

            const cleanAnswer = answer.trim();

            // ✅ Required validation
            if (currentField.required && cleanAnswer === '') {
                addBotMessage("This information is required to proceed. Please provide your answer.", 0);
                return;
            }

            // ✅ Email validation
            if (currentField.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanAnswer)) {
                addBotMessage("Please enter a valid email address.", 0);
                return;
            }

            // ✅ Phone validation
            if (currentField.type === "tel" && !/^\d{10}$/.test(cleanAnswer)) {
                addBotMessage("Please enter a valid 10-digit mobile number.", 0);
                return;
            }

            // ✅ Name validation
            if (currentField.field.toLowerCase().includes("name") && !/^[a-zA-Z\s]+$/.test(cleanAnswer)) {
                addBotMessage("Please enter a valid name (only letters).", 0);
                return;
            }

            // ✅ Store data
            const key = currentField.field.trim().toLowerCase();
            formData[key] = cleanAnswer;

            // 🔥 IMPORTANT LOGIC (YES / NO)
            if (key === "has_query") {

                if (cleanAnswer === "No") {
                    // addBotMessage("No problem! Submitting your details.", 0);

                    // ❌ Skip query field
                    currentQuestion = script.fields.length;

                    setTimeout(() => {
                        askNextQuestion(); // direct submit
                    }, 0);

                    return;
                }

                // ✅ If YES → continue normally (query field ayega)
            }

            currentQuestion++;
            awaitingResponse = false;

            if (currentQuestion >= script.fields.length) {
                askNextQuestion();
                return;
            }

            setTimeout(() => {
                askNextQuestion();
            }, 0);
        }
    
        
        function submitFormData() {
            const data = {
                formType: "Chatbot",

                student_name: formData.student_name || "",
                age: formData.age || "",
                grade: formData.grade || "",
                school_name: formData.school_name || "",
                stream_decided: formData.stream_decided || "",
                stream: formData.stream || "",
                phone: formData.phone || "",
                contact_mode: formData.contact_mode || "",
                query_type: formData.query_type || "",
                query: formData.query || ""
            };

            fetch("https://script.google.com/macros/s/AKfycbzZ4g80xNxmW3J5b9fNkFR1Jbu2W-9whFTRHf7rvxjEG6UiHEDv66MNfqCPNutUJr0uow/exec", {
                method: "POST",
                body: JSON.stringify(data)
            })
            .then(res => res.json())   // ✅ better than text()
            .then(res => {
                console.log("RESPONSE:", res);

                if (res.status === "success") {
                    showSuccessMessage();
                } else {
                    showErrorMessage(res.message || "Submission failed");
                }
            })
            .catch(err => {
                console.error("ERROR:", err);
                showErrorMessage("Failed to submit");
            });
        }





        function showSuccessMessage() {
            let successMessage = `
                <div class="message bot-message" style="margin-top: 15px;">
                    Thank you. We will contact you shortly.
                </div>
            `;

            let chatBox = document.getElementById("chatBox");
            let successDiv = document.createElement('div');
            // successDiv.innerHTML = successMessage;
            chatBox.appendChild(successDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        }

        function showErrorMessage(errorMsg) {
            let errorMessage = `
                <div style="background: #ffebee; color: #c62828; padding: 18px; border-radius: 15px; margin: 15px 0; text-align: center;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 10px;">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <h3 style="margin-top: 0; margin-bottom: 10px;">Submission Error</h3>
                    <p style="margin-bottom: 0;">${errorMsg}</p>
                </div>
            `;

            let chatBox = document.getElementById("chatBox");
            let errorDiv = document.createElement('div');
            errorDiv.innerHTML = errorMessage;
            chatBox.appendChild(errorDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        }

       function selectOption(element, field, value) {

        // ❌ Prevent double click
        if (element.classList.contains("selected")) return;

        // 🔥 Remove previous selection
        const allOptions = element.parentElement.querySelectorAll(".option");
        allOptions.forEach(opt => opt.classList.remove("active"));

        // ✅ Add active style
        element.classList.add("active");

        // ✅ Save data
        formData[field] = value;

        // ⏳ Small delay for UX
        setTimeout(() => {

            let chatBox = document.getElementById("chatBox");

            // ✅ Show user message
            let userMessage = document.createElement('div');
            userMessage.className = 'message user-message';
            userMessage.textContent = value;

            chatBox.appendChild(userMessage);
            chatBox.scrollTop = chatBox.scrollHeight;

            // 🔒 Disable options after select
            element.parentElement.querySelectorAll(".option").forEach(opt => {
                opt.style.pointerEvents = "none";
                opt.style.opacity = "0.6";
            });

            // 🔥 ⭐ IMPORTANT LOGIC (YES / NO)
            if (field === "has_query" && value === "No") {

                // addBotMessage("Submitting your details.", 0);

                // ❌ Skip query field
                currentQuestion = botScripts[currentScript].fields.length;

                setTimeout(() => {
                    askNextQuestion(); // direct submit
                }, 500);

                return;
            }

            // 👉 Normal flow (YES ya baaki fields)
            currentQuestion++;
            askNextQuestion();

        }, 400);
    }


    function toggleChat() {
    const chat = document.getElementById("chatContainer");

    if (chat.style.display === "flex") {
        chat.style.display = "none";
    } else {
        chat.style.display = "flex";
    }
    }
