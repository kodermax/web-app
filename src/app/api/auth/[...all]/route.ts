import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@qco/web-auth";

export const { GET, POST } = toNextJsHandler(auth.handler);
