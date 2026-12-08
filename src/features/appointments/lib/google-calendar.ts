type GoogleTokenResponse = {
  access_token?: string;
  error?: string;
  error_description?: string;
};

export async function getGoogleAccessToken() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return null;
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: "refresh_token",
  });

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const json = (await response.json()) as GoogleTokenResponse;
  if (!response.ok || !json.access_token) {
    throw new Error(
      json.error_description ?? json.error ?? "Google token exchange failed",
    );
  }

  return json.access_token;
}

export async function createGoogleCalendarEvent(input: {
  title: string;
  description?: string;
  startsAt: string;
  endsAt: string;
  attendeeEmail?: string;
}) {
  const accessToken = await getGoogleAccessToken();
  if (!accessToken) {
    return { synced: false as const, eventId: null };
  }

  const calendarId = process.env.GOOGLE_CALENDAR_ID ?? "primary";

  const response = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        summary: input.title,
        description: input.description,
        start: { dateTime: input.startsAt },
        end: { dateTime: input.endsAt },
        attendees: input.attendeeEmail
          ? [{ email: input.attendeeEmail }]
          : undefined,
      }),
    },
  );

  const json = (await response.json()) as { id?: string; error?: { message?: string } };
  if (!response.ok || !json.id) {
    throw new Error(json.error?.message ?? "Failed to create Google Calendar event");
  }

  return { synced: true as const, eventId: json.id };
}
