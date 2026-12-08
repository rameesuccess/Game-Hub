import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "56dec1378b2d4ecdbe270a1a10943d31",
  },
});
