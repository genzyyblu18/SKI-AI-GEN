
exports.handler = async function (event) {
    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            success: true,
            message: "SKY AI GEN backend is working!",
            videoEngine: "Not connected yet"
        })
    };
};
