const fetch = require("node-fetch");
const { sortNotifications } = require("../utils/priority");

exports.getNotifications = async (query) => {
    const res = await fetch("API_URL");
    const data = await res.json();

    let notifications = data.notifications;

    if (query.notification_type) {
        notifications = notifications.filter(
            n => n.Type === query.notification_type
        );
    }

    const sorted = sortNotifications(notifications);

    return {
        notifications: sorted.slice(0, query.limit || 10)
    };
};