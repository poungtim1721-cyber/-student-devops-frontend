async function checkIn() {
    const statusEl = document.getElementById("status");
    const resultEl = document.getElementById("result");

    statusEl.textContent = "กำลังเชื่อมต่อเซิร์ฟเวอร์... (ครั้งแรกอาจใช้เวลา ~30 วินาที)";
    resultEl.textContent = "";

    try {
        const params = new URLSearchParams({
            studentId: STUDENT_CONFIG.studentId,
            studentName: STUDENT_CONFIG.studentName,
        });

        const response = await fetch(`${STUDENT_CONFIG.backendApiUrl}/?${params}`);
        const text = await response.text();

        statusEl.textContent = `สถานะ: ${response.status} ${response.statusText}`;
        resultEl.textContent = text;
    } catch (error) {
        statusEl.textContent = "เชื่อมต่อไม่สำเร็จ ลองกดใหม่อีกครั้ง";
        resultEl.textContent = String(error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("studentId").textContent = STUDENT_CONFIG.studentId;
    document.getElementById("studentName").textContent = STUDENT_CONFIG.studentName;
    document.getElementById("apiUrl").textContent = STUDENT_CONFIG.backendApiUrl;
    document.getElementById("checkinBtn").addEventListener("click", checkIn);
});