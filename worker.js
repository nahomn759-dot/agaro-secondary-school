export default {
  async fetch(request) {
    return new Response(
      JSON.stringify({
        status: "online",
        name: "ASK NAHUM AI",
        message: "Your Smart School & Learning Assistant"
      }),
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  }
};