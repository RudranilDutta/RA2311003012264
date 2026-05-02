function getPriority(type) {
    if (type === "Placement") return 3;
    if (type === "Result") return 2;
    return 1;
}

function sortNotifications(notifications) {
    return notifications.sort((a, b) => {
        const p = getPriority(b.Type) - getPriority(a.Type);
        if (p !== 0) return p;

        return new Date(b.Timestamp) - new Date(a.Timestamp);
    });
}

module.exports = { sortNotifications };