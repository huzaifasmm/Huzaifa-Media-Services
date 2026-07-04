/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: "Roasts & Jokes" | "Stories & Creative" | "Interactive Games" | "Entertainment Recommenders";
  iconName: string; // Resolves to a lucide-react icon
  badge?: string;
  fields: FieldConfig[];
}

export type FieldType = "text" | "select" | "words";

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  defaultValue?: string;
  options?: { value: string; label: string }[];
}

export interface HistoryItem {
  id: string;
  featureId: string;
  featureName: string;
  timestamp: string;
  inputs: Record<string, string>;
  result: any; // Can be string, markdown, or JSON array/object
  isFavorite: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  type: "success" | "error" | "info";
}
