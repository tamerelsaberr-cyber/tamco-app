import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PAYMENT_ID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;
const TXID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;

function getPiApiKey(): string | null {
  const key = process.env.PI_API_KEY?.trim();
  return key ? key : null;
}

async function forwardPiResponse(response: Response): Promise<NextResponse> {
  if (response.status === 204 || response.status === 205 || response.status === 304) {
    return new NextResponse(null, { status: response.status });
  }

  const body = await response.text();
  const contentType = response.headers.get("content-type");

  return new NextResponse(body, {
    status: response.status,
    headers: contentType ? { "Content-Type": contentType } : undefined,
  });
}

export async function POST(request: Request): Promise<NextResponse> {
  const apiKey = getPiApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { error: "Pi payment service is not configured." },
      { status: 500 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json({ error: "Request body must be an object." }, { status: 400 });
  }

  const fields = payload as Record<string, unknown>;
  const paymentId = fields.paymentId;
  const txid = fields.txid;

  if (typeof paymentId !== "string" || !PAYMENT_ID_PATTERN.test(paymentId)) {
    return NextResponse.json({ error: "Invalid paymentId." }, { status: 400 });
  }

  if (typeof txid !== "string" || !TXID_PATTERN.test(txid)) {
    return NextResponse.json({ error: "Invalid txid." }, { status: 400 });
  }

  try {
    const piResponse = await fetch(
      `https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/complete`,
      {
        method: "POST",
        headers: {
          Authorization: `Key ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ txid }),
        cache: "no-store",
      }
    );

    return await forwardPiResponse(piResponse);
  } catch {
    return NextResponse.json(
      { error: "Could not connect to Pi Network Platform API." },
      { status: 502 }
    );
  }
}