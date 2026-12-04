const EventEmitter = require("events");

const appEvents = new EventEmitter();

appEvents.on("user:registered", (user) => {

    console.log(
        "New user registered:",
        user.email
    );

});

appEvents.on("chat:message", (data) => {

    console.log(
        data.username + ": " + data.message
    );

});

module.exports = appEvents;