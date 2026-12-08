const STUDENT_CONFIG = {
    studentId: "68022930", // ต้องขึ้นต้นด้วย 67 หรือ 68 และเป็นตัวเลข 8 หลัก
    studentName: "KITTITHON PHAUNGTIM", // ต้องกรอกชื่อจริง ห้ามเป็นค่าว่าง
    backendApiUrl: "https://devops-teacher-api.onrender.com"
};

if (typeof module !== "undefined") {
    module.exports = { STUDENT_CONFIG };
}