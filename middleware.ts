import { NextRequest, NextResponse } from "next/server"

const unauthorizedResponse = () =>
  new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Update Status"',
    },
  })

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/api/portfolio") && request.method === "GET") {
    return NextResponse.next()
  }

  const username = process.env.UPDATE_STATUS_USERNAME
  const password = process.env.UPDATE_STATUS_PASSWORD

  if (!username || !password) {
    return new NextResponse("Update status credentials are not configured.", { status: 500 })
  }

  const authorization = request.headers.get("authorization")
  if (!authorization?.startsWith("Basic ")) {
    return unauthorizedResponse()
  }

  const encodedCredentials = authorization.slice(6)

  let decodedCredentials = ""
  try {
    decodedCredentials = atob(encodedCredentials)
  } catch {
    return unauthorizedResponse()
  }

  const separatorIndex = decodedCredentials.indexOf(":")
  if (separatorIndex < 0) {
    return unauthorizedResponse()
  }

  const requestUsername = decodedCredentials.slice(0, separatorIndex)
  const requestPassword = decodedCredentials.slice(separatorIndex + 1)

  if (requestUsername !== username || requestPassword !== password) {
    return unauthorizedResponse()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/update-status/:path*", "/api/portfolio/:path*"],
}
