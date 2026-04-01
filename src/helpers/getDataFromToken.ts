import { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

export function getDataFromToken(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      throw new Error("No token found");
    }

    const decoded = jwt.verify(token, process.env.TOKEN_SECRET!) as JwtPayload;

    return decoded.id;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
}
