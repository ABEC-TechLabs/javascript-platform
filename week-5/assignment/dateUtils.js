// dateUtils.js - Handles date operations
function getCurrentDate() {
    return new Date().toLocaleDateString();
}

function getCurrentTime() {
    return new Date().toLocaleTimeString();
}

function formatDate(date, format = 'dd/mm/yyyy') {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    
    return format
        .replace('dd', day)
        .replace('mm', month)
        .replace('yyyy', year);
}

module.exports = {
    getCurrentDate,
    getCurrentTime,
    formatDate
};