// The chef: only the kitchen knows which dishes contain nuts.
const DISHES = {
  1: { dish: "עוגת גזר", nuts: true, answer: "כן, יש בה אגוזי מלך" },
  2: { dish: "סלט ירקות", nuts: false, answer: "לא, אין בו אגוזים" },
  3: { dish: "פסטה ברוטב פסטו", nuts: true, answer: "כן, יש ברוטב צנוברים וקשיו" },
};

const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  // Lets the public site (a different address) read the answer.
  "Access-Control-Allow-Origin": "*",
};

export default {
  async fetch(request) {
    const id = new URL(request.url).searchParams.get("dish");
    if (id === null || !Object.hasOwn(DISHES, id)) {
      return new Response(JSON.stringify({ error: "אין מנה כזאת בתפריט" }), {
        status: 404,
        headers: HEADERS,
      });
    }
    return new Response(JSON.stringify(DISHES[id]), { headers: HEADERS });
  },
};
