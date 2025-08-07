import { fetchNui } from "./fetchNui";
import { CaseData } from "../data/caseData";

export interface OpenCaseResponse {
  status: "success" | "error";
  winItem?: any;
  winIndex?: number;
  message?: string;
}

export interface GetCaseDataResponse {
  status: "ok" | "error";
  data?: CaseData[];
  message?: string;
}

// Lấy dữ liệu hòm từ backend
export const getCaseData = async (): Promise<CaseData[]> => {
  try {
    const response = await fetchNui<GetCaseDataResponse>("getCaseData", {});
    if (response.status === "ok" && response.data) {
      return response.data;
    }
    throw new Error(response.message || "Failed to get case data");
  } catch (error) {
    console.error("Error fetching case data:", error);
    throw error;
  }
};

// Mở hòm
export const openCase = async (caseId: number): Promise<OpenCaseResponse> => {
  try {
    const response = await fetchNui<OpenCaseResponse>("openCase", { caseId });
    return response;
  } catch (error) {
    console.error("Error opening case:", error);
    return {
      status: "error",
      message: "Có lỗi xảy ra khi mở hòm!",
    };
  }
};
