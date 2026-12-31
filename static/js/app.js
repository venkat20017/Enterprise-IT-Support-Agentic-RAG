
const chat = document.getElementById("chat");
const form = document.getElementById("chatForm");
const question = document.getElementById("question");
const trace = document.getElementById("trace");
const sourceUsed = document.getElementById("sourceUsed");

const modal = document.getElementById("uploadModal");
const fileInput = document.getElementById("fileInput");
const adminKey = document.getElementById("adminKey");
const uploadBtn = document.getElementById("uploadBtn");
const uploadStatus = document.getElementById("uploadStatus");
const fileName = document.getElementById("fileName");

const traceCount = document.getElementById("traceCount");

let isAsking = false;


// -------------------------------------
// 1. SAFE TEXT HANDLING
// -------------------------------------

function escapeHtml(value = "") {
    if (typeof value !== "string") {
        value = String(value ?? "");
    }

    return value.replace(/[&<>'"]/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
    })[char]);
}


function normalizeAnswer(value) {
    if (typeof value === "string") {
        return value;
    }

    if (Array.isArray(value)) {
        return value
            .filter(block =>
                block &&
                typeof block === "object" &&
                block.type === "text"
            )
            .map(block => block.text || "")
            .join("\n");
    }

    return String(value ?? "");
}


function formatText(value = "") {
    return escapeHtml(normalizeAnswer(value))
        .replace(/\n/g, "<br>");
}


// -------------------------------------
// 2. MESSAGE RENDERING
// -------------------------------------

function addMessage(role, text, source = "", citations = []) {

    const wrap = document.createElement("div");

    wrap.className = `message ${role}`;

    const isAssistant = role === "assistant";

    const avatar = isAssistant
        ? `<div class="avatar">N</div>`
        : "";

    const author = isAssistant
        ? `<div class="message-author">
               Nova Assistant <span>AI</span>
           </div>`
        : "";

    const safeText = formatText(text);

    let sourceHtml = "";

    if (source) {
        sourceHtml = `
            <div class="answer-source">
                ◈ ${escapeHtml(source)}
            </div>
        `;
    }

    let citationHtml = "";

    if (Array.isArray(citations) && citations.length > 0) {

        const items = citations.map(citation => {

            const title = escapeHtml(
                citation.title || "Source document"
            );

            const url = citation.url || "";

            let link;

            try {
                const parsedUrl = new URL(url);

                if (
                    parsedUrl.protocol === "https:" ||
                    parsedUrl.protocol === "http:"
                ) {
                    link = `
                        <a href="${escapeHtml(parsedUrl.href)}"
                           target="_blank"
                           rel="noopener noreferrer">
                            ↗ ${title}
                        </a>
                    `;
                } else {
                    link = `<span class="citation-name">${title}</span>`;
                }

            } catch {
                link = `<span class="citation-name">${title}</span>`;
            }

            return link;

        }).join("");

        citationHtml = `
            <div class="citations">
                <strong>◈ References</strong>
                ${items}
            </div>
        `;
    }

    wrap.innerHTML = `
        ${avatar}

        <div class="message-content">

            ${author}

            <div class="bubble">
                ${safeText}
                ${sourceHtml}
                ${citationHtml}
            </div>

        </div>
    `;

    chat.appendChild(wrap);

    chat.scrollTop = chat.scrollHeight;

    return wrap;
}


// -------------------------------------
// 3. LOADING ANIMATION
// -------------------------------------

function showLoading() {

    const loading = document.createElement("div");

    loading.className = "message assistant";
    loading.id = "aiLoading";

    loading.innerHTML = `
        <div class="avatar">N</div>

        <div class="message-content">

            <div class="message-author">
                Nova Assistant <span>AI</span>
            </div>

            <div class="bubble loading-bubble">

                <div class="loading-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <span>Analyzing your request...</span>

            </div>

        </div>
    `;

    chat.appendChild(loading);

    chat.scrollTop = chat.scrollHeight;
}


function removeLoading() {

    const loading = document.getElementById("aiLoading");

    if (loading) {
        loading.remove();
    }
}


// -------------------------------------
// 4. LANGGRAPH TRACE
// -------------------------------------

function renderTrace(items = []) {

    if (!Array.isArray(items)) {
        items = [];
    }

    traceCount.textContent = items.length;

    if (items.length === 0) {

        trace.innerHTML = `
            <div class="empty-trace">
                <div class="empty-trace-icon">⌘</div>
                <strong>No execution steps</strong>
                <span>Waiting for agent activity.</span>
            </div>
        `;

        return;
    }

    trace.innerHTML = items.map(item => {

        return `
            <div class="trace-item">
                ${escapeHtml(String(item))}
            </div>
        `;

    }).join("");
}


// -------------------------------------
// 5. ASK AGENT
// -------------------------------------

async function askAgent(q) {

    if (isAsking || !q.trim()) {
        return;
    }

    isAsking = true;

    addMessage("user", q);

    question.value = "";
    question.style.height = "auto";

    renderTrace([
        "Initializing LangGraph workflow..."
    ]);

    sourceUsed.textContent = "Processing...";

    const btn = form.querySelector(".send-btn");

    btn.disabled = true;

    showLoading();

    try {

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: q
            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.detail || "Unable to process your request."
            );

        }

        removeLoading();

        const answer = normalizeAnswer(data.answer);

        addMessage(
            "assistant",
            answer || "The agent returned an empty response.",
            data.source_used || "",
            data.citations || []
        );

        renderTrace(data.trace || []);

        sourceUsed.textContent =
            data.source_used || "Unknown";

    } catch (error) {

        removeLoading();

        addMessage(
            "assistant",
            `Something went wrong: ${error.message}`
        );

        renderTrace([
            "Request failed",
            error.message
        ]);

        sourceUsed.textContent = "Error";

        console.error("Agent error:", error);

    } finally {

        isAsking = false;

        btn.disabled = false;

        question.focus();

    }
}


// -------------------------------------
// 6. CHAT FORM
// -------------------------------------

form.addEventListener("submit", event => {

    event.preventDefault();

    const q = question.value.trim();

    if (q) {
        askAgent(q);
    }

});


// Enter to send, Shift + Enter for newline

question.addEventListener("keydown", event => {

    if (
        event.key === "Enter" &&
        !event.shiftKey &&
        !event.isComposing
    ) {

        event.preventDefault();

        form.requestSubmit();

    }

});


// Automatically resize textarea

question.addEventListener("input", () => {

    question.style.height = "auto";

    question.style.height =
        Math.min(question.scrollHeight, 140) + "px";

});


// -------------------------------------
// 7. SUGGESTED QUESTIONS
// -------------------------------------

document.querySelectorAll(".example").forEach(button => {

    button.addEventListener("click", () => {

        const q = button.textContent.trim();

        askAgent(q);

    });

});


// -------------------------------------
// 8. DOCUMENT UPLOAD MODAL
// -------------------------------------

document.getElementById("openUpload").addEventListener(
    "click",
    () => {

        modal.classList.remove("hidden");

        uploadStatus.textContent = "";

        uploadStatus.className = "upload-status";

    }
);


document.getElementById("closeUpload").addEventListener(
    "click",
    closeModal
);


function closeModal() {

    modal.classList.add("hidden");

}


modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeModal();
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});


// -------------------------------------
// 9. FILE SELECTION
// -------------------------------------

fileInput.addEventListener("change", () => {

    const file = fileInput.files[0];

    fileName.textContent = file
        ? file.name
        : "No file selected";

    uploadStatus.textContent = "";

    uploadStatus.className = "upload-status";

});


// -------------------------------------
// 10. DOCUMENT INGESTION
// -------------------------------------

uploadBtn.addEventListener("click", async () => {

    const file = fileInput.files[0];

    const key = adminKey.value.trim();

    if (!file) {

        uploadStatus.textContent =
            "Please select a document first.";

        uploadStatus.className = "upload-status error";

        return;

    }

    if (!key) {

        uploadStatus.textContent =
            "Please enter your admin API key.";

        uploadStatus.className = "upload-status error";

        return;

    }

    uploadBtn.disabled = true;

    uploadBtn.innerHTML = `
        <span>Indexing document...</span>
        <span>◌</span>
    `;

    uploadStatus.textContent =
        "Uploading and indexing your document...";

    uploadStatus.className = "upload-status";

    const formData = new FormData();

    formData.append("file", file);

    try {

        const response = await fetch("/api/ingest", {

            method: "POST",

            headers: {
                "X-Admin-Key": key
            },

            body: formData

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.detail || "Document upload failed."
            );

        }

        uploadStatus.textContent =
            `Successfully indexed ${data.file}: ${data.chunks} chunks.`;

        uploadStatus.className = "upload-status success";

        console.log("Document ingestion:", data);

        fileInput.value = "";

        fileName.textContent = "No file selected";

        adminKey.value = "";

    } catch (error) {

        uploadStatus.textContent =
            `Error: ${error.message}`;

        uploadStatus.className = "upload-status error";

        console.error("Upload error:", error);

    } finally {

        uploadBtn.disabled = false;

        uploadBtn.innerHTML = `
            <span>Index Document</span>
            <span>↑</span>
        `;

    }

});
