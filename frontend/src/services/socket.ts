import { io } from "socket.io-client";
import { getWebSocketPath } from "@/utils/config";

export default io({
  path: getWebSocketPath(),
  transports: ["websocket", "polling"],
  autoConnect: false,
});
