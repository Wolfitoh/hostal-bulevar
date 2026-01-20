import { Alert } from "src/app/domain/models/entities/utils/alert";

export interface UIState {
    isLoading: boolean;
    alert: Alert | null;
}