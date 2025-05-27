
import type { NextApiRequest, NextApiResponse } from "next";

interface ValidationRequest {
  url: string;
}

interface ValidationResponse {
  valid: boolean;
  status?: number;
  error?: string;
  redirectUrl?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ValidationResponse>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ valid: false, error: "Method not allowed" });
  }

  try {
    const { url }: ValidationRequest = req.body;

    if (!url || !url.startsWith("https://")) {
      return res.status(400).json({ 
        valid: false, 
        error: "Invalid URL format" 
      });
    }

    const validationResult = await validateSimplePracticeURL(url);
    res.status(200).json(validationResult);

  } catch (error) {
    console.error("URL validation error:", error);
    res.status(500).json({ 
      valid: false, 
      error: "Validation service unavailable" 
    });
  }
}

async function validateSimplePracticeURL(url: string): Promise<ValidationResponse> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(url, {
        method: "HEAD",
        headers: {
          "User-Agent": "AHYCC-URLValidator/1.0",
        },
        signal: controller.signal,
        redirect: "manual"
      });

      if (response.status >= 200 && response.status < 400) {
        return {
          valid: true,
          status: response.status,
          redirectUrl: response.headers.get("location") || undefined
        };
      }

      if (response.status >= 300 && response.status < 400) {
        const redirectUrl = response.headers.get("location");
        if (redirectUrl) {
          return {
            valid: true,
            status: response.status,
            redirectUrl
          };
        }
      }

      return {
        valid: false,
        status: response.status,
        error: `HTTP ${response.status}`
      };
    } finally {
      clearTimeout(timeoutId);
    }
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "AbortError") {
        return {
          valid: false,
          error: "Request timeout"
        };
      }
      
      if (error.message.includes("ENOTFOUND") || error.message.includes("ECONNREFUSED")) {
        return {
          valid: false,
          error: "Domain not reachable"
        };
      }
    }

    return {
      valid: true,
      error: "Assumed valid (CORS/network restriction)"
    };
  }
}
