export function formatDate(value) {
    if (!value) return "-";
    const d = new Date(value);
    if (isNaN(d)) return String(value);
    return d.toLocaleDateString();
}

export function formatDateTime(value) {
    if (!value) return "-";
    const d = new Date(value);
    if (isNaN(d)) return String(value);
    return d.toLocaleString();
}

export function normalizePriorityKey(priority) {
    if (!priority) return null;
    return String(priority).toLowerCase().replace(/\s+/g, "_");
}

export function normalizeStatusKey(status) {
    if (!status) return null;
    return String(status).toLowerCase().replace(/\s+/g, "_");
}

export function formatPriority(priority) {
    const key = normalizePriorityKey(priority) || "medium";
    return key.replace(/_/g, " ").replace(/(^|\s)\S/g, (t) => t.toUpperCase());
}

export function formatStatus(status) {
    const key = normalizeStatusKey(status) || "pending";
    return key.replace(/_/g, " ").replace(/(^|\s)\S/g, (t) => t.toUpperCase());
}

export function getPriorityColor(priority) {
    const key = normalizePriorityKey(priority);
    if (key === "low") return "success";
    if (key === "high") return "danger";
    return "warning"; // medium / default
}

export function getStatusColor(status) {
    const key = normalizeStatusKey(status);
    if (key === "completed") return "success";
    if (key === "in_progress") return "info";
    return "secondary"; // pending / default
}

export default {
    formatDate,
    formatDateTime,
    normalizePriorityKey,
    normalizeStatusKey,
    formatPriority,
    formatStatus,
    getPriorityColor,
    getStatusColor,
};