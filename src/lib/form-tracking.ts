// Form tracking helper — fires CRM lead events fire-and-forget.
// trackingId/locationId/projectId come from the platform integration picker.

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

export const FORM_TRACKING_ID = "tk_f5155c0034d048d49a821797ab95dfe1";
export const FORM_LOCATION_ID = "ObS0FmfUjm0dgyh1JJpt";
export const FORM_PROJECT_ID = "1789841633774149143";

export const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: { version: "2021-07-28" },
    body,
  }).catch(() => {});
};

export type DiagnosticAnswers = {
  firstName: string;
  email: string;
  spaceType: string;
  visitors: string;
  tech: string;
  obstacle: string;
  funding: string;
};

// Custom field IDs returned by register_custom_field
export const DIAGNOSTIC_CUSTOM_FIELDS = {
  spaceType: "NgSgQ6aiqL2PRdfVpMZO",
  visitors: "1We2IFBHgBZtvlIMF1yr",
  tech: "UfY2enyiwCdR4ZR43eN1",
  obstacle: "6eaPT5vb3pnn4shrVRLI",
  funding: "WlffBwnyaMXM8MALQKJB",
} as const;

export const trackDiagnosticSubmission = (answers: DiagnosticAnswers) => {
  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: "diagnostico-madurez-inmersiva",
    formData: {
      first_name: answers.firstName,
      email: answers.email,
    },
    formLabels: {
      first_name: "Nombre",
      email: "Email",
    },
    url: typeof window !== "undefined" ? window.location.href : "",
    title: typeof document !== "undefined" ? document.title : "",
    path: typeof window !== "undefined" ? window.location.pathname : "",
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    trackingId: FORM_TRACKING_ID,
    locationId: FORM_LOCATION_ID,
    projectId: FORM_PROJECT_ID,
    sessionId:
      typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    properties: {
      deviceType:
        typeof navigator !== "undefined" && /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
      source: "ai_studio",
      projectId: FORM_PROJECT_ID,
      formName: "Diagnóstico de Madurez Inmersiva",
    },
  };

  postTrackingEvent(trackingPayload, {
    customFields: {
      [DIAGNOSTIC_CUSTOM_FIELDS.spaceType]: {
        value: answers.spaceType,
        label: "Tipo de espacio cultural",
      },
      [DIAGNOSTIC_CUSTOM_FIELDS.visitors]: {
        value: answers.visitors,
        label: "Visitantes mensuales",
      },
      [DIAGNOSTIC_CUSTOM_FIELDS.tech]: {
        value: answers.tech,
        label: "Tecnologías inmersivas actuales",
      },
      [DIAGNOSTIC_CUSTOM_FIELDS.obstacle]: {
        value: answers.obstacle,
        label: "Mayor obstáculo actual",
      },
      [DIAGNOSTIC_CUSTOM_FIELDS.funding]: {
        value: answers.funding,
        label: "Interés en fondos europeos",
      },
    },
  });
};
