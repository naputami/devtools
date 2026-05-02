export type Base64TransformMode = "encode" | "decode";

export type Base64FeedbackVariant = "success" | "error" | "neutral";

export interface Base64FeedbackMessage {
  variant: Base64FeedbackVariant;
  message: string;
}

export interface Base64OperationResult {
  mode: Base64TransformMode;
  output: string;
  feedback: Base64FeedbackMessage | null;
}
