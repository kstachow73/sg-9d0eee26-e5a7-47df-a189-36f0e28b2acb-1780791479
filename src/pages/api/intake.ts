
import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/integrations/supabase/client";

interface IntakeData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  zipCode: string;
  preferredService: string;
  symptoms: string[];
  urgency: "low" | "medium" | "high";
  previousTherapy: boolean;
  insuranceProvider?: string;
  preferredDays: string[];
  preferredTimes: string[];
  additionalNotes: string;
  source: string;
  timestamp: string;
}

interface NotificationData {
  clientName: string;
  email: string;
  phone: string;
  service: string;
  urgency: string;
  symptoms: string[];
  submittedAt: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const intakeData: IntakeData = req.body;

    const { data, error } = await supabase
      .from("client_intake")
      .insert([
        {
          first_name: intakeData.firstName,
          last_name: intakeData.lastName,
          email: intakeData.email,
          phone: intakeData.phone,
          date_of_birth: intakeData.dateOfBirth,
          zip_code: intakeData.zipCode,
          preferred_service: intakeData.preferredService,
          symptoms: intakeData.symptoms,
          urgency: intakeData.urgency,
          previous_therapy: intakeData.previousTherapy,
          insurance_provider: intakeData.insuranceProvider,
          preferred_days: intakeData.preferredDays,
          preferred_times: intakeData.preferredTimes,
          additional_notes: intakeData.additionalNotes,
          source: intakeData.source,
          status: "pending",
          created_at: new Date().toISOString()
        }
      ])
      .select();

    if (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ error: "Failed to save intake data" });
    }

    const notificationData: NotificationData = {
      clientName: `${intakeData.firstName} ${intakeData.lastName}`,
      email: intakeData.email,
      phone: intakeData.phone,
      service: intakeData.preferredService,
      urgency: intakeData.urgency,
      symptoms: intakeData.symptoms,
      submittedAt: intakeData.timestamp
    };

    await sendTherapistNotification(notificationData);

    const simplePracticeUrl = buildSimplePracticeRedirectUrl(intakeData);

    res.status(200).json({
      success: true,
      message: "Intake data saved successfully",
      redirectUrl: simplePracticeUrl,
      intakeId: data[0]?.id
    });

  } catch (error) {
    console.error("API error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

async function sendTherapistNotification(data: NotificationData) {
  try {
    const emailContent = `
      New Client Intake Submission
      
      Client: ${data.clientName}
      Email: ${data.email}
      Phone: ${data.phone}
      Service Requested: ${data.service}
      Urgency: ${data.urgency}
      Concerns: ${data.symptoms.join(", ")}
      Submitted: ${new Date(data.submittedAt).toLocaleString()}
      
      Please review the full intake in your admin dashboard and follow up with the client.
    `;

    const { error } = await supabase
      .from("notifications")
      .insert([
        {
          type: "new_intake",
          recipient: "therapist",
          title: `New Intake: ${data.clientName}`,
          message: emailContent,
          data: data,
          created_at: new Date().toISOString()
        }
      ]);

    if (error) {
      console.error("Failed to create notification:", error);
    }

    if (process.env.THERAPIST_EMAIL) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "intake@ahycc.com",
          to: [process.env.THERAPIST_EMAIL],
          subject: `New Client Intake: ${data.clientName}`,
          text: emailContent,
        }),
      });
    }

  } catch (error) {
    console.error("Failed to send notification:", error);
  }
}

function buildSimplePracticeRedirectUrl(intakeData: IntakeData): string {
  const baseUrl = "https://ahealthieryoucounselingcenter.clientsecure.me";
  const params = new URLSearchParams();

  params.append("service", intakeData.preferredService);
  params.append("provider", "kevin-stachowiak");
  params.append("zip", intakeData.zipCode);
  
  if (intakeData.symptoms.length > 0) {
    params.append("concern", intakeData.symptoms.join(","));
  }
  
  if (intakeData.urgency === "high") {
    params.append("priority", "urgent");
  }

  return `${baseUrl}?${params.toString()}`;
}
