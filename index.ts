import { Hono } from "hono";
import { withAuth } from "./middleware/withAuth";
import type { Variables } from "hono/types";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { auth } from "./routes/authRoute";


const app = new Hono<{Variables: Variables}>().basePath("/api/v1");
app.use(logger())
app.use(cors({
    origin:"*",
    credentials: true,
}))
app.get("/", (c) => c.text("Hello World"));
app.route("/auth", auth)



app.get("/me", withAuth, async (c) => {
    const user = c.get('user');
    return c.json({
        message : "Hello " + user.email + "!",
    });
})




export default app;


  